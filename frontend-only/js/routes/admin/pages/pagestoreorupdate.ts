import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\PageController::pagestoreorupdate
 * @see app/Http/Controllers/Backend/PageController.php:63
 * @route /admin/pages/add-edit/{uuid?}
 */
export const pagestoreorupdate = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: pagestoreorupdate.url(args, options),
    method: 'post',
})

pagestoreorupdate.definition = {
    methods: ['post'],
    url: '\/admin\/pages\/add-edit\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\PageController::pagestoreorupdate
 * @see app/Http/Controllers/Backend/PageController.php:63
 * @route /admin/pages/add-edit/{uuid?}
 */
pagestoreorupdate.url = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return pagestoreorupdate.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\PageController::pagestoreorupdate
 * @see app/Http/Controllers/Backend/PageController.php:63
 * @route /admin/pages/add-edit/{uuid?}
 */
pagestoreorupdate.post = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: pagestoreorupdate.url(args, options),
    method: 'post',
})

export default pagestoreorupdate
