import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\RequirmentContoller::requirementsDelete
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:46
 * @route /admin/requirements/delete/{id}
 */
export const requirementsDelete = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: requirementsDelete.url(args, options),
    method: 'delete',
})

requirementsDelete.definition = {
    methods: ['delete'],
    url: '\/admin\/requirements\/delete\/{id}',
}

/**
 * @see \App\Http\Controllers\Backend\RequirmentContoller::requirementsDelete
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:46
 * @route /admin/requirements/delete/{id}
 */
requirementsDelete.url = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return requirementsDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\RequirmentContoller::requirementsDelete
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:46
 * @route /admin/requirements/delete/{id}
 */
requirementsDelete.delete = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: requirementsDelete.url(args, options),
    method: 'delete',
})

export default requirementsDelete
