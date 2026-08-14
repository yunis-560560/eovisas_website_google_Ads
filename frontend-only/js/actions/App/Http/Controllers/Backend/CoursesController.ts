import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults, validateParameters } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\CoursesController::index
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses'
 */
export const index = (args: { university: string | number } | [university: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/universities/{university}/courses',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\CoursesController::index
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses'
 */
index.url = (args: { university: string | number } | [university: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { university: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    university: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        university: args.university,
                }

    return index.definition.url
            .replace('{university}', parsedArgs.university.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CoursesController::index
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses'
 */
index.get = (args: { university: string | number } | [university: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\CoursesController::index
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses'
 */
index.head = (args: { university: string | number } | [university: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\CoursesController::createoredit
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses/add-edit/{uuid?}'
 */
export const createoredit = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createoredit.url(args, options),
    method: 'get',
})

createoredit.definition = {
    methods: ["get","head"],
    url: '/admin/universities/{university}/courses/add-edit/{uuid?}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\CoursesController::createoredit
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses/add-edit/{uuid?}'
 */
createoredit.url = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    university: args[0],
                    uuid: args[1],
                }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
            "uuid",
        ])

    const parsedArgs = {
                        university: args.university,
                                uuid: args.uuid,
                }

    return createoredit.definition.url
            .replace('{university}', parsedArgs.university.toString())
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CoursesController::createoredit
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses/add-edit/{uuid?}'
 */
createoredit.get = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createoredit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\CoursesController::createoredit
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses/add-edit/{uuid?}'
 */
createoredit.head = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: createoredit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\CoursesController::storeorupdate
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses/add-edit/{uuid?}'
 */
export const storeorupdate = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

storeorupdate.definition = {
    methods: ["post"],
    url: '/admin/universities/{university}/courses/add-edit/{uuid?}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\CoursesController::storeorupdate
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses/add-edit/{uuid?}'
 */
storeorupdate.url = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    university: args[0],
                    uuid: args[1],
                }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
            "uuid",
        ])

    const parsedArgs = {
                        university: args.university,
                                uuid: args.uuid,
                }

    return storeorupdate.definition.url
            .replace('{university}', parsedArgs.university.toString())
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CoursesController::storeorupdate
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses/add-edit/{uuid?}'
 */
storeorupdate.post = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\CoursesController::deleteMethod
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses/delete/{uuid}'
 */
export const deleteMethod = (args: { university: string | number, uuid: string | number } | [university: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})

deleteMethod.definition = {
    methods: ["delete"],
    url: '/admin/universities/{university}/courses/delete/{uuid}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Backend\CoursesController::deleteMethod
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses/delete/{uuid}'
 */
deleteMethod.url = (args: { university: string | number, uuid: string | number } | [university: string | number, uuid: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    university: args[0],
                    uuid: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        university: args.university,
                                uuid: args.uuid,
                }

    return deleteMethod.definition.url
            .replace('{university}', parsedArgs.university.toString())
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CoursesController::deleteMethod
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route '/admin/universities/{university}/courses/delete/{uuid}'
 */
deleteMethod.delete = (args: { university: string | number, uuid: string | number } | [university: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})
const CoursesController = { index, createoredit, storeorupdate, deleteMethod, delete: deleteMethod }

export default CoursesController
