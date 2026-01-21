export function loginMock(email, password)
{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({id:1, email})
        }, 500)
    })
}