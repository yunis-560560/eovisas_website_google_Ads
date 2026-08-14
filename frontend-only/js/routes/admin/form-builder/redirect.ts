import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\FormBuilderController::redirect
 * @see app/Http/Controllers/Backend/FormBuilderController.php:15
 * @route /admin/form-builder-redirect
 */
export const redirect = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: redirect.url(options),
    method: 'post',
})

redirect.definition = {
    methods: ['post'],
    url: '\/admin\/form-builder-redirect',
}

/**
 * @see \App\Http\Controllers\Backend\FormBuilderController::redirect
 * @see app/Http/Controllers/Backend/FormBuilderController.php:15
 * @route /admin/form-builder-redirect
 */
redirect.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return redirect.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\FormBuilderController::redirect
 * @see app/Http/Controllers/Backend/FormBuilderController.php:15
 * @route /admin/form-builder-redirect
 */
redirect.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: redirect.url(options),
    method: 'post',
})

export default redirect
