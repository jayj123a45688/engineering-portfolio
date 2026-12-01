// Parameterised transposed-form FIR filter, signed fixed point, one sample per clock.
//
// y[n] = sum_k c[k] * x[n-k], accumulated in ACC_W bits (two's complement wrap-around), then
// optional round-half-up, arithmetic shift right by COEF_FRAC, and saturation to DATA_W bits.
// Bit-exact with demos/fpga-dsp/fixed_point.py. Output is registered: latency = 1 clock after in_valid.
// No ready signal: the filter accepts a sample on every clock where in_valid is high.
// Simulated with Icarus Verilog only; not synthesised or run on an FPGA.
`default_nettype none

module fir_filter #(
    parameter integer TAPS      = 31,
    parameter integer DATA_W    = 16,
    parameter integer COEF_W    = 16,
    parameter integer COEF_FRAC = 15,
    parameter integer ACC_W     = 40,
    parameter integer ROUND     = 1,
    parameter integer SATURATE  = 1
) (
    input  wire                     clk,
    input  wire                     rst,
    input  wire                     in_valid,
    input  wire signed [DATA_W-1:0] in_sample,
    input  wire [TAPS*COEF_W-1:0]   coefs,
    output reg                      out_valid,
    output reg  signed [DATA_W-1:0] out_sample
);
    localparam integer PROD_W  = DATA_W + COEF_W;
    localparam integer SHIFT_W = ACC_W - COEF_FRAC;

    // One multiplier per tap; products sign-extended to the accumulator width.
    wire signed [ACC_W-1:0] product [0:TAPS-1];
    genvar tap;
    generate
        for (tap = 0; tap < TAPS; tap = tap + 1) begin : g_multiply
            wire signed [COEF_W-1:0] coefficient = coefs[tap*COEF_W +: COEF_W];
            wire signed [PROD_W-1:0] full = in_sample * coefficient;
            if (ACC_W > PROD_W) begin : g_extend
                assign product[tap] = {{(ACC_W - PROD_W){full[PROD_W-1]}}, full};
            end else begin : g_same
                assign product[tap] = full;
            end
        end
    endgenerate

    // Transposed form: partial sums move toward tap 0, one register per tap.
    reg signed [ACC_W-1:0] partial [1:TAPS-1];
    wire signed [ACC_W-1:0] sum = product[0] + partial[1];

    integer index;
    always @(posedge clk) begin
        if (rst) begin
            for (index = 1; index < TAPS; index = index + 1) partial[index] <= {ACC_W{1'b0}};
        end else if (in_valid) begin
            for (index = 1; index < TAPS - 1; index = index + 1)
                partial[index] <= product[index] + partial[index + 1];
            partial[TAPS-1] <= product[TAPS-1];
        end
    end

    // Output stage: rounding constant, arithmetic shift, saturation or wrap-around.
    localparam [ACC_W-1:0] HALF = (ROUND != 0) ? ({{(ACC_W - 1){1'b0}}, 1'b1} << (COEF_FRAC - 1)) : {ACC_W{1'b0}};
    // The low COEF_FRAC bits are discarded by the shift below, by design.
    /* verilator lint_off UNUSED */
    wire signed [ACC_W-1:0]   rounded = sum + HALF;
    /* verilator lint_on UNUSED */
    wire signed [SHIFT_W-1:0] shifted = rounded[ACC_W-1:COEF_FRAC];
    localparam signed [SHIFT_W-1:0] MAX_OUT = (SHIFT_W'(1) <<< (DATA_W - 1)) - SHIFT_W'(1);
    localparam signed [SHIFT_W-1:0] MIN_OUT = -(SHIFT_W'(1) <<< (DATA_W - 1));
    wire signed [DATA_W-1:0] limited =
        (SATURATE == 0)      ? shifted[DATA_W-1:0] :
        (shifted > MAX_OUT)  ? MAX_OUT[DATA_W-1:0] :
        (shifted < MIN_OUT)  ? MIN_OUT[DATA_W-1:0] :
                               shifted[DATA_W-1:0];

    always @(posedge clk) begin
        if (rst) begin
            out_valid  <= 1'b0;
            out_sample <= {DATA_W{1'b0}};
        end else begin
            out_valid <= in_valid;
            if (in_valid) out_sample <= limited;
        end
    end
endmodule

`default_nettype wire
