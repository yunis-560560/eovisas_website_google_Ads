import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CategoryController::categorydelete
 * @see app/Http/Controllers/Backend/CategoryController.php:89
 * @route /admin/category/delete/{uuid?}
 */
export const categorydelete = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: categorydelete.url(args, options),
    method: 'delete',
})

categorydelete.definition = {
    methods: ['delete'],
    url: '\/admin\/category\/delete\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\CategoryController::categorydelete
 * @see app/Http/Controllers/Backend/CategoryController.php:89
 * @route /admin/category/delete/{uuid?}
 */
categorydelete.url = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return categorydelete.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CategoryController::categorydelete
 * @see app/Http/Controllers/Backend/CategoryController.php:89
 * @route /admin/category/delete/{uuid?}
 */
categorydelete.delete = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: categorydelete.url(args, options),
    method: 'delete',
})

export default categorydelete
