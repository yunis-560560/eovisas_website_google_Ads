import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CategoryController::storeorupdate
 * @see app/Http/Controllers/Backend/CategoryController.php:52
 * @route /admin/category/add-edit/{uuid?}
 */
export const storeorupdate = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

storeorupdate.definition = {
    methods: ['post'],
    url: '\/admin\/category\/add-edit\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\CategoryController::storeorupdate
 * @see app/Http/Controllers/Backend/CategoryController.php:52
 * @route /admin/category/add-edit/{uuid?}
 */
storeorupdate.url = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return storeorupdate.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CategoryController::storeorupdate
 * @see app/Http/Controllers/Backend/CategoryController.php:52
 * @route /admin/category/add-edit/{uuid?}
 */
storeorupdate.post = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

export default storeorupdate
