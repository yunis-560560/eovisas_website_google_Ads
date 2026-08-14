import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::index
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:14
 * @route '/admin/application-management'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/application-management',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::index
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:14
 * @route '/admin/application-management'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::index
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:14
 * @route '/admin/application-management'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::index
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:14
 * @route '/admin/application-management'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::view
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:112
 * @route '/admin/application-management/{uuid}'
 */
export const view = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})

view.definition = {
    methods: ["get","head"],
    url: '/admin/application-management/{uuid}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::view
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:112
 * @route '/admin/application-management/{uuid}'
 */
view.url = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        uuid: args.uuid,
                }

    return view.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::view
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:112
 * @route '/admin/application-management/{uuid}'
 */
view.get = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::view
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:112
 * @route '/admin/application-management/{uuid}'
 */
view.head = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: view.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::assignStaff
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:177
 * @route '/admin/application-management/{uuid}/assign-staff'
 */
export const assignStaff = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: assignStaff.url(args, options),
    method: 'post',
})

assignStaff.definition = {
    methods: ["post"],
    url: '/admin/application-management/{uuid}/assign-staff',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::assignStaff
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:177
 * @route '/admin/application-management/{uuid}/assign-staff'
 */
assignStaff.url = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        uuid: args.uuid,
                }

    return assignStaff.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::assignStaff
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:177
 * @route '/admin/application-management/{uuid}/assign-staff'
 */
assignStaff.post = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: assignStaff.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::statusUpdate
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:156
 * @route '/admin/application-management/{uuid}/status'
 */
export const statusUpdate = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: statusUpdate.url(args, options),
    method: 'post',
})

statusUpdate.definition = {
    methods: ["post"],
    url: '/admin/application-management/{uuid}/status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::statusUpdate
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:156
 * @route '/admin/application-management/{uuid}/status'
 */
statusUpdate.url = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        uuid: args.uuid,
                }

    return statusUpdate.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::statusUpdate
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:156
 * @route '/admin/application-management/{uuid}/status'
 */
statusUpdate.post = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: statusUpdate.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::followUp
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:197
 * @route '/admin/application-management/{uuid}/follow-up'
 */
export const followUp = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: followUp.url(args, options),
    method: 'post',
})

followUp.definition = {
    methods: ["post"],
    url: '/admin/application-management/{uuid}/follow-up',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::followUp
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:197
 * @route '/admin/application-management/{uuid}/follow-up'
 */
followUp.url = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        uuid: args.uuid,
                }

    return followUp.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::followUp
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:197
 * @route '/admin/application-management/{uuid}/follow-up'
 */
followUp.post = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: followUp.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::uploadDocument
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:227
 * @route '/admin/upload-document'
 */
export const uploadDocument = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: uploadDocument.url(options),
    method: 'post',
})

uploadDocument.definition = {
    methods: ["post"],
    url: '/admin/upload-document',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::uploadDocument
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:227
 * @route '/admin/upload-document'
 */
uploadDocument.url = (options?: RouteQueryOptions) => {
    return uploadDocument.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\ApplicationManagementController::uploadDocument
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:227
 * @route '/admin/upload-document'
 */
uploadDocument.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: uploadDocument.url(options),
    method: 'post',
})
const ApplicationManagementController = { index, view, assignStaff, statusUpdate, followUp, uploadDocument }

export default ApplicationManagementController
