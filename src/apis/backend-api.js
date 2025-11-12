const apiUrl = "http://5.223.60.44:8082/api/v1"

export const getTodoList = async () => {
    const opts = {
        headers: {
            'Content-Type': 'application/json',
        },
        method: 'GET',
    }
    const apiUrlFetch = apiUrl + "/to_do/list"

    const resp = await fetch(apiUrlFetch, opts)

    const respJson = await resp.json()

    return respJson
}

export const insertTodoList = async (reqBody) => {
    const opts = {
        headers: {
            'Content-Type': 'application/json',
        },
        method: 'POST',
    }

    opts.body = JSON.stringify(reqBody)

    const apiUrlFetch = apiUrl + "/to_do/insert"

    const resp = await fetch(apiUrlFetch, opts)

    const respJson = await resp.json()

    return respJson
}

export const updateTodoList = async (reqBody) => {
    const opts = {
        headers: {
            'Content-Type': 'application/json',
        },
        method: 'PUT',
    }

    opts.body = JSON.stringify(reqBody)

    const apiUrlFetch = apiUrl + "/to_do/update"

    const resp = await fetch(apiUrlFetch, opts)

    const respJson = await resp.json()

    return respJson
}

export const deleteTodoList = async (reqBody) => {
    const opts = {
        headers: {
            'Content-Type': 'application/json',
        },
        method: 'DELETE',
    }

    opts.body = JSON.stringify({id: reqBody})

    const apiUrlFetch = apiUrl + "/to_do/delete"

    const resp = await fetch(apiUrlFetch, opts)

    const respJson = await resp.json()

    return respJson
}