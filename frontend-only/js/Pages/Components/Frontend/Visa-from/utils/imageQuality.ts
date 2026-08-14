declare const cv: any;

export function calculateBlur(src: any): number {

    const gray = new cv.Mat();

    const lap = new cv.Mat();

    const mean = new cv.Mat();

    const stddev = new cv.Mat();

    cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);

    cv.Laplacian(gray, lap, cv.CV_64F);

    cv.meanStdDev(lap, mean, stddev);

    const variance =

        Math.pow(stddev.doubleAt(0, 0), 2);

    gray.delete();
    lap.delete();
    mean.delete();
    stddev.delete();

    return variance;

}
