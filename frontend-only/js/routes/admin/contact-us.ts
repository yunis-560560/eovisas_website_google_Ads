import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\PageController::contactUs
 * @see app/Http/Controllers/Backend/PageController.php:106
 * @route /admin/contact-us
 */
export const contactUs = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: contactUs.url(options),
    method: 'get',
})

contactUs.definition = {
    methods: ['get','head'],
    url: '\/admin\/contact-us',
}

/**
 * @see \App\Http\Controllers\Backend\PageController::contactUs
 * @see app/Http/Controllers/Backend/PageController.php:106
 * @route /admin/contact-us
 */
contactUs.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return contactUs.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\PageController::contactUs
 * @see app/Http/Controllers/Backend/PageController.php:106
 * @route /admin/contact-us
 */
contactUs.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: contactUs.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\PageController::contactUs
 * @see app/Http/Controllers/Backend/PageController.php:106
 * @route /admin/contact-us
 */
contactUs.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: contactUs.url(options),
    method: 'head',
})

export default contactUs
