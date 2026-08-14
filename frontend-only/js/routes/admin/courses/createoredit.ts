import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CoursesController::createoredit
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses/add-edit/{uuid?}
 */
export const createoredit = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: createoredit.url(args, options),
    method: 'get',
})

createoredit.definition = {
    methods: ['get','head'],
    url: '\/admin\/universities\/{university}\/courses\/add-edit\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\CoursesController::createoredit
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses/add-edit/{uuid?}
 */
createoredit.url = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (Array.isArray(args)) {
        args = {
            university: args[0],
            uuid: args[1],
        }
    }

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
 * @route /admin/universities/{university}/courses/add-edit/{uuid?}
 */
createoredit.get = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: createoredit.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\CoursesController::createoredit
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses/add-edit/{uuid?}
 */
createoredit.head = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: createoredit.url(args, options),
    method: 'head',
})

export default createoredit
