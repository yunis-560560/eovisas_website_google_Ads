import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\StudentApplicationProcess::course
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:27
 * @route /generate-application/{course}
 */
export const course = (args: { course: string | { uuid: string } } | [course: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: course.url(args, options),
    method: 'get',
})

course.definition = {
    methods: ['get','head'],
    url: '\/generate-application\/{course}',
}

/**
 * @see \App\Http\Controllers\Frontend\StudentApplicationProcess::course
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:27
 * @route /generate-application/{course}
 */
course.url = (args: { course: string | { uuid: string } } | [course: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return course.definition.url
            .replace('{course}', parsedArgs.course.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\StudentApplicationProcess::course
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:27
 * @route /generate-application/{course}
 */
course.get = (args: { course: string | { uuid: string } } | [course: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: course.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\StudentApplicationProcess::course
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:27
 * @route /generate-application/{course}
 */
course.head = (args: { course: string | { uuid: string } } | [course: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: course.url(args, options),
    method: 'head',
})

export default course
