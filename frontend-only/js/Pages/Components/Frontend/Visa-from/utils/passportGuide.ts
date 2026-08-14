/**
 * Shared passport guide.
 *
 * This is the SINGLE source of truth
 * for the scanner UI, detection and
 * image capture.
 */
export interface PassportGuide {

    /**
     * Left position in screen pixels.
     */
    x: number;

    /**
     * Top position in screen pixels.
     */
    y: number;

    /**
     * Guide width.
     */
    width: number;

    /**
     * Guide height.
     */
    height: number;

}
