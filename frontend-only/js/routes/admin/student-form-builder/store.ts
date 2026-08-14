import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\StudentFromBuilderController::store
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:36
 * @route /admin/student-form-builder/{courseFormBuilder}
 */
export const store = (args: { courseFormBuilder: string | { uuid: string } } | [courseFormBuilder: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ['post'],
    url: '\/admin\/student-form-builder\/{courseFormBuilder}',
}

/**
 * @see \App\Http\Controllers\Backend\StudentFromBuilderController::store
 * @see app/Http/Controllers/Backend/StudentFromBuilderController.php:36
 * @route /admin/student-form-builder/{courseFormBuilder}
 */
store.url = (args: { courseFormBuilder: string | { uuid: string } } | [courseFormBuilder: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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
 * @route /admin/student-form-builder/{courseFormBuilder}
 */
store.post = (args: { courseFormBuilder: string | { uuid: string } } | [courseFormBuilder: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: store.url(args, options),
    method: 'post',
})

export default store
