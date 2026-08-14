import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\StudentFromBuilderController::studentFormBuilder
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:14
 * @route /admin/student-form-builder/{course}
 */
export const studentFormBuilder = (args: { course: string | { uuid: string } } | [course: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: studentFormBuilder.url(args, options),
    method: 'get',
})

studentFormBuilder.definition = {
    methods: ['get','head'],
    url: '\/admin\/student-form-builder\/{course}',
}

/**
 * @see \App\Http\Controllers\Backend\StudentFromBuilderController::studentFormBuilder
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:14
 * @route /admin/student-form-builder/{course}
 */
studentFormBuilder.url = (args: { course: string | { uuid: string } } | [course: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    const parsedArgs = {
        course: typeof args.course === 'object'
            ? args.course.uuid
            : args.course,
    }

    return studentFormBuilder.definition.url
            .replace('{course}', parsedArgs.course.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\StudentFromBuilderController::studentFormBuilder
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:14
 * @route /admin/student-form-builder/{course}
 */
studentFormBuilder.get = (args: { course: string | { uuid: string } } | [course: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: studentFormBuilder.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\StudentFromBuilderController::studentFormBuilder
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:14
 * @route /admin/student-form-builder/{course}
 */
studentFormBuilder.head = (args: { course: string | { uuid: string } } | [course: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: studentFormBuilder.url(args, options),
    method: 'head',
})

export default studentFormBuilder
