import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\BlogController::contactstore
 * @see app/Http/Controllers/Frontend/BlogController.php:88
 * @route /contact-us
 */
export const contactstore = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: contactstore.url(options),
    method: 'post',
})

contactstore.definition = {
    methods: ['post'],
    url: '\/contact-us',
}

/**
 * @see \App\Http\Controllers\Frontend\BlogController::contactstore
 * @see app/Http/Controllers/Frontend/BlogController.php:88
 * @route /contact-us
 */
contactstore.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return contactstore.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\BlogController::contactstore
 * @see app/Http/Controllers/Frontend/BlogController.php:88
 * @route /contact-us
 */
contactstore.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: contactstore.url(options),
    method: 'post',
})

export default contactstore
