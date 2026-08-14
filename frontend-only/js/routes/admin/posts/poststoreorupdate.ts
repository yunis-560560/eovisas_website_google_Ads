import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\PostController::poststoreorupdate
 * @see app/Http/Controllers/Backend/PostController.php:65
 * @route /admin/posts/add-edit/{uuid?}
 */
export const poststoreorupdate = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: poststoreorupdate.url(args, options),
    method: 'post',
})

poststoreorupdate.definition = {
    methods: ['post'],
    url: '\/admin\/posts\/add-edit\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\PostController::poststoreorupdate
 * @see app/Http/Controllers/Backend/PostController.php:65
 * @route /admin/posts/add-edit/{uuid?}
 */
poststoreorupdate.url = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return poststoreorupdate.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\PostController::poststoreorupdate
 * @see app/Http/Controllers/Backend/PostController.php:65
 * @route /admin/posts/add-edit/{uuid?}
 */
poststoreorupdate.post = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: poststoreorupdate.url(args, options),
    method: 'post',
})

export default poststoreorupdate
