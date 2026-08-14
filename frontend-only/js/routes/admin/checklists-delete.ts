import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::checklistsDelete
 * @see app/Http/Controllers/Frontend/NewsletterController.php:79
 * @route /admin/checklists/{uuid}
 */
export const checklistsDelete = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: checklistsDelete.url(args, options),
    method: 'delete',
})

checklistsDelete.definition = {
    methods: ['delete'],
    url: '\/admin\/checklists\/{uuid}',
}

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::checklistsDelete
 * @see app/Http/Controllers/Frontend/NewsletterController.php:79
 * @route /admin/checklists/{uuid}
 */
checklistsDelete.url = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    if (Array.isArray(args)) {
        args = {
            uuid: args[0],
        }
    }

    const parsedArgs = {
        uuid: args.uuid,
    }

    return checklistsDelete.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::checklistsDelete
 * @see app/Http/Controllers/Frontend/NewsletterController.php:79
 * @route /admin/checklists/{uuid}
 */
checklistsDelete.delete = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: checklistsDelete.url(args, options),
    method: 'delete',
})

export default checklistsDelete
