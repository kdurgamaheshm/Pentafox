//section1 
//1:- Optimize the waterfall

async function getUsers(userIds){
    const results = usersId.map(id=>
        fetch(`/users/${id}`).then(res=>
            res.json())
    );
    return Promise.all(requests);
}

