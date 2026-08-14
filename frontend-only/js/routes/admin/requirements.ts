import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\RequirmentContoller::requirements
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:12
 * @route /admin/requirements
 */
export const requirements = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: requirements.url(options),
    method: 'get',
})

requirements.definition = {
    methods: ['get','head'],
    url: '\/admin\/requirements',
}

/**
 * @see \App\Http\Controllers\Backend\RequirmentContoller::requirements
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:12
 * @route /admin/requirements
 */
requirements.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return requirements.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\RequirmentContoller::requirements
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:12
 * @route /admin/requirements
 */
requirements.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: requirements.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\RequirmentContoller::requirements
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:12
 * @route /admin/requirements
 */
requirements.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: requirements.url(options),
    method: 'head',
})

export default requirements
