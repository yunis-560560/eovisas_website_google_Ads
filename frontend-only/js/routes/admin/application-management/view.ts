import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::view
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:90
 * @route /admin/application-management/{uuid}
 */
export const view = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: view.url(args, options),
    method: 'get',
})

view.definition = {
    methods: ['get','head'],
    url: '\/admin\/application-management\/{uuid}',
}

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::view
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:90
 * @route /admin/application-management/{uuid}
 */
view.url = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return view.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::view
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:90
 * @route /admin/application-management/{uuid}
 */
view.get = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: view.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::view
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:90
 * @route /admin/application-management/{uuid}
 */
view.head = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: view.url(args, options),
    method: 'head',
})

export default view
