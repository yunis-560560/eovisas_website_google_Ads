import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\API\PassportValidate::validate
 * @see app/Http/Controllers/API/PassportValidate.php:64
 * @route /api/passport/validate
 */
export const validate = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: validate.url(options),
    method: 'post',
})

validate.definition = {
    methods: ['post'],
    url: '\/api\/passport\/validate',
}

/**
 * @see \App\Http\Controllers\API\PassportValidate::validate
 * @see app/Http/Controllers/API/PassportValidate.php:64
 * @route /api/passport/validate
 */
validate.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return validate.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\API\PassportValidate::validate
 * @see app/Http/Controllers/API/PassportValidate.php:64
 * @route /api/passport/validate
 */
validate.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: validate.url(options),
    method: 'post',
})

export default validate
