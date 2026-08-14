import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\StudentApplicationManagement::index
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:12
 * @route '/admin/student-applications'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/student-applications',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\StudentApplicationManagement::index
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:12
 * @route '/admin/student-applications'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\StudentApplicationManagement::index
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:12
 * @route '/admin/student-applications'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\StudentApplicationManagement::index
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:12
 * @route '/admin/student-applications'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\StudentApplicationManagement::view
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:53
 * @route '/admin/student-applications/{uuid}'
 */
export const view = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})

view.definition = {
    methods: ["get","head"],
    url: '/admin/student-applications/{uuid}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\StudentApplicationManagement::view
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:53
 * @route '/admin/student-applications/{uuid}'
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
* @see \App\Http\Controllers\Backend\StudentApplicationManagement::view
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:53
 * @route '/admin/student-applications/{uuid}'
 */
view.get = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\StudentApplicationManagement::view
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:53
 * @route '/admin/student-applications/{uuid}'
 */
view.head = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: view.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\StudentApplicationManagement::update
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:83
 * @route '/admin/student-applications/{uuid}'
 */
export const update = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/admin/student-applications/{uuid}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\StudentApplicationManagement::update
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:83
 * @route '/admin/student-applications/{uuid}'
 */
update.url = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\StudentApplicationManagement::update
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:83
 * @route '/admin/student-applications/{uuid}'
 */
update.post = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})
const StudentApplicationManagement = { index, view, update }

export default StudentApplicationManagement
