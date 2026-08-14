import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\RoleController::roleDelete
 * @see app/Http/Controllers/Backend/RoleController.php:74
 * @route /admin/role/{id}
 */
export const roleDelete = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: roleDelete.url(args, options),
    method: 'delete',
})

roleDelete.definition = {
    methods: ['delete'],
    url: '\/admin\/role\/{id}',
}

/**
 * @see \App\Http\Controllers\Backend\RoleController::roleDelete
 * @see app/Http/Controllers/Backend/RoleController.php:74
 * @route /admin/role/{id}
 */
roleDelete.url = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    const parsedArgs = {
        id: args.id,
    }

    return roleDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\RoleController::roleDelete
 * @see app/Http/Controllers/Backend/RoleController.php:74
 * @route /admin/role/{id}
 */
roleDelete.delete = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: roleDelete.url(args, options),
    method: 'delete',
})

export default roleDelete
