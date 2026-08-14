declare const cv:any;

export function brightness(src:any){

    const gray=new cv.Mat();

    cv.cvtColor(

        src,

        gray,

        cv.COLOR_RGBA2GRAY

    );

    const mean=cv.mean(gray);

    gray.delete();

    return mean[0];

}
