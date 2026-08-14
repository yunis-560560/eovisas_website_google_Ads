import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\AuthController::changepassword
 * @see app/Http/Controllers/Frontend/AuthController.php:331
 * @route /changepassword
 */
export const changepassword = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: changepassword.url(options),
    method: 'post',
})

changepassword.definition = {
    methods: ['post'],
    url: '\/changepassword',
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::changepassword
 * @see app/Http/Controllers/Frontend/AuthController.php:331
 * @route /changepassword
 */
changepassword.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return changepassword.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::changepassword
 * @see app/Http/Controllers/Frontend/AuthController.php:331
 * @route /changepassword
 */
changepassword.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: changepassword.url(options),
    method: 'post',
})

export default changepassword
