import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CoursesController::courses
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses
 */
export const courses = (args: { university: string | number } | [university: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: courses.url(args, options),
    method: 'get',
})

courses.definition = {
    methods: ['get','head'],
    url: '\/admin\/universities\/{university}\/courses',
}

/**
 * @see \App\Http\Controllers\Backend\CoursesController::courses
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses
 */
courses.url = (args: { university: string | number } | [university: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { university: args }
    }

    if (Array.isArray(args)) {
        args = {
            university: args[0],
        }
    }

    const parsedArgs = {
        university: args.university,
    }

    return courses.definition.url
            .replace('{university}', parsedArgs.university.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CoursesController::courses
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses
 */
courses.get = (args: { university: string | number } | [university: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: courses.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\CoursesController::courses
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses
 */
courses.head = (args: { university: string | number } | [university: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: courses.url(args, options),
    method: 'head',
})

export default courses
