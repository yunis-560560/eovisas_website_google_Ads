import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\StudentApplicationManagement::studentApplications
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:12
 * @route /admin/student-applications
 */
export const studentApplications = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: studentApplications.url(options),
    method: 'get',
})

studentApplications.definition = {
    methods: ['get','head'],
    url: '\/admin\/student-applications',
}

/**
 * @see \App\Http\Controllers\Backend\StudentApplicationManagement::studentApplications
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:12
 * @route /admin/student-applications
 */
studentApplications.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return studentApplications.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\StudentApplicationManagement::studentApplications
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:12
 * @route /admin/student-applications
 */
studentApplications.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: studentApplications.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\StudentApplicationManagement::studentApplications
 * @see app/Http/Controllers/Backend/StudentApplicationManagement.php:12
 * @route /admin/student-applications
 */
studentApplications.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: studentApplications.url(options),
    method: 'head',
})

export default studentApplications
