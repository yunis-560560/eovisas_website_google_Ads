import axios from "axios";
import { ref } from "vue";

export interface UploadOptions {

    side: "front" | "back";

    frontPassportNumber?: string;

}

export interface UploadResponse {

    success: boolean;

    message?: string;

    mrz_data?: any;

    raw_text?: string;

    visual?: string;

    error?: any;

    [key:string]:any;

}

export function useUploadPassport() {

    const uploading = ref(false);

    const progress = ref(0);

    const error = ref<string | null>(null);

    async function uploadPassport(

        file: File,

        options: UploadOptions

    ): Promise<UploadResponse> {

        uploading.value = true;

        progress.value = 0;

        error.value = null;

        try {

            const formData = new FormData();

            if (options.side === "front") {

                formData.append(

                    "passport_image",

                    file,

                    file.name

                );

            }

            else {

                formData.append(

                    "passport_back",

                    file,

                    file.name

                );

                formData.append(

                    "front_passport_number",

                    options.frontPassportNumber ?? ""

                );

            }

            const url =

                options.side === "front"

                    ? "/api/validate-passport"

                    : "/api/validate-passport-back";

            const {

                data

            } = await axios.post<UploadResponse>(

                url,

                formData,

                {

                    headers: {

                        "Content-Type":

                        "multipart/form-data"

                    },

                    timeout:60000,

                    onUploadProgress(event){

                        if(!event.total){

                            return;

                        }

                        progress.value =

                            Math.round(

                                event.loaded *

                                100 /

                                event.total

                            );

                    }

                }

            );

            progress.value = 100;

            return data;

        }

        catch(e:any){

            error.value =

                e?.response?.data?.message ??

                e?.message ??

                "Passport upload failed.";

            throw e;

        }

        finally{

            uploading.value = false;

        }

    }

    return{

        uploadPassport,

        uploading,

        progress,

        error

    };

}
