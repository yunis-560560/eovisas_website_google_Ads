import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::statusUpdate
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:134
 * @route /admin/application-management/{uuid}/status
 */
export const statusUpdate = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: statusUpdate.url(args, options),
    method: 'post',
})

statusUpdate.definition = {
    methods: ['post'],
    url: '\/admin\/application-management\/{uuid}\/status',
}

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::statusUpdate
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:134
 * @route /admin/application-management/{uuid}/status
 */
statusUpdate.url = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return statusUpdate.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::statusUpdate
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:134
 * @route /admin/application-management/{uuid}/status
 */
statusUpdate.post = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: statusUpdate.url(args, options),
    method: 'post',
})

export default statusUpdate
