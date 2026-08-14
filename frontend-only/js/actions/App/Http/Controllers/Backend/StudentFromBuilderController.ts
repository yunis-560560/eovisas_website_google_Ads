import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\StudentFromBuilderController::index
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:14
 * @route '/admin/student-form-builder/{course}'
 */
export const index = (args: { course: string | { uuid: string } } | [course: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/student-form-builder/{course}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\StudentFromBuilderController::index
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:14
 * @route '/admin/student-form-builder/{course}'
 */
index.url = (args: { course: string | { uuid: string } } | [course: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { course: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'uuid' in args) {
            args = { course: args.uuid }
        }
    
    if (Array.isArray(args)) {
        args = {
                    course: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        course: typeof args.course === 'object'
                ? args.course.uuid
                : args.course,
                }

    return index.definition.url
            .replace('{course}', parsedArgs.course.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\StudentFromBuilderController::index
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:14
 * @route '/admin/student-form-builder/{course}'
 */
index.get = (args: { course: string | { uuid: string } } | [course: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\StudentFromBuilderController::index
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:14
 * @route '/admin/student-form-builder/{course}'
 */
index.head = (args: { course: string | { uuid: string } } | [course: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\StudentFromBuilderController::store
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:36
 * @route '/admin/student-form-builder/{courseFormBuilder}'
 */
export const store = (args: { courseFormBuilder: string | { uuid: string } } | [courseFormBuilder: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/student-form-builder/{courseFormBuilder}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\StudentFromBuilderController::store
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:36
 * @route '/admin/student-form-builder/{courseFormBuilder}'
 */
store.url = (args: { courseFormBuilder: string | { uuid: string } } | [courseFormBuilder: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { courseFormBuilder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'uuid' in args) {
            args = { courseFormBuilder: args.uuid }
        }
    
    if (Array.isArray(args)) {
        args = {
                    courseFormBuilder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        courseFormBuilder: typeof args.courseFormBuilder === 'object'
                ? args.courseFormBuilder.uuid
                : args.courseFormBuilder,
                }

    return store.definition.url
            .replace('{courseFormBuilder}', parsedArgs.courseFormBuilder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\StudentFromBuilderController::store
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:36
 * @route '/admin/student-form-builder/{courseFormBuilder}'
 */
store.post = (args: { courseFormBuilder: string | { uuid: string } } | [courseFormBuilder: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})
const StudentFromBuilderController = { index, store }

export default StudentFromBuilderController
