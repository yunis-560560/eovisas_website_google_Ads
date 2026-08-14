import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::checklists
 * @see app/Http/Controllers/Frontend/NewsletterController.php:66
 * @route /admin/checklists
 */
export const checklists = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: checklists.url(options),
    method: 'get',
})

checklists.definition = {
    methods: ['get','head'],
    url: '\/admin\/checklists',
}

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::checklists
 * @see app/Http/Controllers/Frontend/NewsletterController.php:66
 * @route /admin/checklists
 */
checklists.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return checklists.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::checklists
 * @see app/Http/Controllers/Frontend/NewsletterController.php:66
 * @route /admin/checklists
 */
checklists.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: checklists.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::checklists
 * @see app/Http/Controllers/Frontend/NewsletterController.php:66
 * @route /admin/checklists
 */
checklists.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: checklists.url(options),
    method: 'head',
})

export default checklists
