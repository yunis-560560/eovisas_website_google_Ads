import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::newsletter
 * @see app/Http/Controllers/Frontend/NewsletterController.php:15
 * @route /subscribe
 */
export const newsletter = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: newsletter.url(options),
    method: 'post',
})

newsletter.definition = {
    methods: ['post'],
    url: '\/subscribe',
}

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::newsletter
 * @see app/Http/Controllers/Frontend/NewsletterController.php:15
 * @route /subscribe
 */
newsletter.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return newsletter.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::newsletter
 * @see app/Http/Controllers/Frontend/NewsletterController.php:15
 * @route /subscribe
 */
newsletter.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: newsletter.url(options),
    method: 'post',
})

export default newsletter
