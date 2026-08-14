import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::assignStaff
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:155
 * @route /admin/application-management/{uuid}/assign-staff
 */
export const assignStaff = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: assignStaff.url(args, options),
    method: 'post',
})

assignStaff.definition = {
    methods: ['post'],
    url: '\/admin\/application-management\/{uuid}\/assign-staff',
}

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::assignStaff
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:155
 * @route /admin/application-management/{uuid}/assign-staff
 */
assignStaff.url = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return assignStaff.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::assignStaff
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:155
 * @route /admin/application-management/{uuid}/assign-staff
 */
assignStaff.post = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: assignStaff.url(args, options),
    method: 'post',
})

export default assignStaff
