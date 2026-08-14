import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\RequirmentContoller::storeorupdate
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:27
 * @route /admin/requirements/add-edit/{id?}
 */
export const storeorupdate = (args?: { id?: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

storeorupdate.definition = {
    methods: ['post'],
    url: '\/admin\/requirements\/add-edit\/{id?}',
}

/**
 * @see \App\Http\Controllers\Backend\RequirmentContoller::storeorupdate
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:27
 * @route /admin/requirements/add-edit/{id?}
 */
storeorupdate.url = (args?: { id?: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    validateParameters(args, [
        "id",
   ])

    const parsedArgs = {
        id: args?.id,
    }

    return storeorupdate.definition.url
            .replace('{id?}', parsedArgs.id?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\RequirmentContoller::storeorupdate
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:27
 * @route /admin/requirements/add-edit/{id?}
 */
storeorupdate.post = (args?: { id?: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

export default storeorupdate
