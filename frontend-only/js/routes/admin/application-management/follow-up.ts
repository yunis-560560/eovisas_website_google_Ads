import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::followUp
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:175
 * @route /admin/application-management/{uuid}/follow-up
 */
export const followUp = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: followUp.url(args, options),
    method: 'post',
})

followUp.definition = {
    methods: ['post'],
    url: '\/admin\/application-management\/{uuid}\/follow-up',
}

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::followUp
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:175
 * @route /admin/application-management/{uuid}/follow-up
 */
followUp.url = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return followUp.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::followUp
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:175
 * @route /admin/application-management/{uuid}/follow-up
 */
followUp.post = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: followUp.url(args, options),
    method: 'post',
})

export default followUp
