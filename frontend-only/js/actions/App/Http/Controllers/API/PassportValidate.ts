import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\API\PassportValidate::validatePassport
 * @see app/Http/Controllers/API/PassportValidate.php:64
 * @route '/api/passport/validate'
 */
export const validatePassport = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: validatePassport.url(options),
    method: 'post',
})

validatePassport.definition = {
    methods: ["post"],
    url: '/api/passport/validate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\API\PassportValidate::validatePassport
 * @see app/Http/Controllers/API/PassportValidate.php:64
 * @route '/api/passport/validate'
 */
validatePassport.url = (options?: RouteQueryOptions) => {
    return validatePassport.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\API\PassportValidate::validatePassport
 * @see app/Http/Controllers/API/PassportValidate.php:64
 * @route '/api/passport/validate'
 */
validatePassport.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: validatePassport.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\API\PassportValidate::validatePassportBack
 * @see app/Http/Controllers/API/PassportValidate.php:132
 * @route '/api/passport/validate-back'
 */
export const validatePassportBack = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: validatePassportBack.url(options),
    method: 'post',
})

validatePassportBack.definition = {
    methods: ["post"],
    url: '/api/passport/validate-back',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\API\PassportValidate::validatePassportBack
 * @see app/Http/Controllers/API/PassportValidate.php:132
 * @route '/api/passport/validate-back'
 */
validatePassportBack.url = (options?: RouteQueryOptions) => {
    return validatePassportBack.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\API\PassportValidate::validatePassportBack
 * @see app/Http/Controllers/API/PassportValidate.php:132
 * @route '/api/passport/validate-back'
 */
validatePassportBack.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: validatePassportBack.url(options),
    method: 'post',
})
const PassportValidate = { validatePassport, validatePassportBack }

export default PassportValidate
