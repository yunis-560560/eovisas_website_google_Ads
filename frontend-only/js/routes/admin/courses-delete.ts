import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CoursesController::coursesDelete
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses/delete/{uuid}
 */
export const coursesDelete = (args: { university: string | number, uuid: string | number } | [university: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: coursesDelete.url(args, options),
    method: 'delete',
})

coursesDelete.definition = {
    methods: ['delete'],
    url: '\/admin\/universities\/{university}\/courses\/delete\/{uuid}',
}

/**
 * @see \App\Http\Controllers\Backend\CoursesController::coursesDelete
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses/delete/{uuid}
 */
coursesDelete.url = (args: { university: string | number, uuid: string | number } | [university: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (Array.isArray(args)) {
        args = {
            university: args[0],
            uuid: args[1],
        }
    }

    const parsedArgs = {
        university: args.university,
        uuid: args.uuid,
    }

    return coursesDelete.definition.url
            .replace('{university}', parsedArgs.university.toString())
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CoursesController::coursesDelete
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses/delete/{uuid}
 */
coursesDelete.delete = (args: { university: string | number, uuid: string | number } | [university: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: coursesDelete.url(args, options),
    method: 'delete',
})

export default coursesDelete
