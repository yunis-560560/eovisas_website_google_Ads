import { reactive } from "vue";

export interface PassportForm {

    passport_number: string;

    first_name: string;

    middle_name: string;

    last_name: string;

    date_of_birth: string;

    gender: string;

    nationality: string;

    place_of_birth: string;

    place_of_issue: string;

    date_of_issue: string;

    date_of_expiry: string;

    mrz_code: string;

}

export function usePassportForm() {

    const form = reactive<PassportForm>({

        passport_number: "",

        first_name: "",

        middle_name: "",

        last_name: "",

        date_of_birth: "",

        gender: "",

        nationality: "",

        place_of_birth: "",

        place_of_issue: "",

        date_of_issue: "",

        date_of_expiry: "",

        mrz_code: ""

    });

    function value(...keys: any[]) {

        for (const key of keys) {

            if (

                key !== undefined &&

                key !== null &&

                key !== ""

            ) {

                return String(key).trim();

            }

        }

        return "";

    }

    function fill(data: any) {

        if (!data) return;

        form.passport_number = value(

            data.card_no,

            data.passport_number,

            data.passportNo,

            data.document_number

        );

        form.first_name = value(

            data.first_name,

            data.given_name,

            data.givenName,

            data.firstname

        );

        form.middle_name = value(

            data.middle_name,

            data.middleName

        );

        form.last_name = value(

            data.last_name,

            data.surname,

            data.family_name,

            data.lastname

        );

        form.date_of_birth = value(

            data.date_of_birth,

            data.birth_date,

            data.dob

        );

        form.gender = value(

            data.gender,

            data.sex

        );

        form.nationality = value(

            data.nationality,

            data.country,

            data.country_code

        );

        form.place_of_birth = value(

            data.place_of_birth,

            data.birth_place

        );

        form.place_of_issue = value(

            data.place_of_issue,

            data.issuing_place

        );

        form.date_of_issue = value(

            data.date_of_issue,

            data.issue_date

        );

        form.date_of_expiry = value(

            data.date_of_expiry,

            data.expiry_date,

            data.expiration_date

        );

        form.mrz_code = value(

            data.mrz_code,

            data.mrz,

            data.raw_mrz

        );

    }

    function update(

        key: keyof PassportForm,

        value: string

    ) {

        form[key] = value;

    }

    function reset() {

        Object.keys(form).forEach(key => {

            form[key as keyof PassportForm] = "";

        });

    }

    return {

        form,

        fill,

        update,

        reset

    };

}
