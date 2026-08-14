import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\PageController::pagedelete
 * @see app/Http/Controllers/Backend/PageController.php:90
 * @route /admin/pages/delete/{uuid?}
 */
export const pagedelete = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: pagedelete.url(args, options),
    method: 'delete',
})

pagedelete.definition = {
    methods: ['delete'],
    url: '\/admin\/pages\/delete\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\PageController::pagedelete
 * @see app/Http/Controllers/Backend/PageController.php:90
 * @route /admin/pages/delete/{uuid?}
 */
pagedelete.url = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    if (Array.isArray(args)) {
        args = {
            uuid: args[0],
        }
    }

    validateParameters(args, [
        "uuid",
   ])

    const parsedArgs = {
        uuid: args?.uuid,
    }

    return pagedelete.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\PageController::pagedelete
 * @see app/Http/Controllers/Backend/PageController.php:90
 * @route /admin/pages/delete/{uuid?}
 */
pagedelete.delete = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: pagedelete.url(args, options),
    method: 'delete',
})

export default pagedelete
