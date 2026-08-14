import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::subscriber
 * @see app/Http/Controllers/Frontend/NewsletterController.php:55
 * @route /admin/subscriber
 */
export const subscriber = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: subscriber.url(options),
    method: 'get',
})

subscriber.definition = {
    methods: ['get','head'],
    url: '\/admin\/subscriber',
}

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::subscriber
 * @see app/Http/Controllers/Frontend/NewsletterController.php:55
 * @route /admin/subscriber
 */
subscriber.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return subscriber.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::subscriber
 * @see app/Http/Controllers/Frontend/NewsletterController.php:55
 * @route /admin/subscriber
 */
subscriber.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: subscriber.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::subscriber
 * @see app/Http/Controllers/Frontend/NewsletterController.php:55
 * @route /admin/subscriber
 */
subscriber.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: subscriber.url(options),
    method: 'head',
})

export default subscriber
