document.addEventListener("DOMContentLoaded", ()=>{
    document.querySelector(".add").addEventListener("click", ()=>{
        let inp = document.querySelector(".inp")
        if(inp.value.trim()){

            let tr = document.createElement("tr")
            tr.innerHTML = `
            <td class='firstTd'>${inp.value.trim()}</td>
            <td class='secondTd'>
            <button class='btn btn-warning edit'>Edit</button>
            </td>
            `
            document.querySelector("tbody").append(tr)
            inp.value = ""
        }
    })



    document.body.addEventListener('click', (e)=>{
        if(e.target.classList.contains('edit')){
            let tr = e.target.closest('tr')
            let td = tr.querySelector(".firstTd")
            let tdVal = td.innerHTML
            td.innerHTML = `
            <input  type='text' class='form-control newInp' value='${tdVal}'>
            `
            let secondTd = tr.querySelector(".secondTd")
            secondTd.innerHTML = `
            <button class='btn btn-danger save'>Save</button>
            `

        }
    })

    document.body.addEventListener('click', (e)=>{
        if(e.target.classList.contains('save')){
            let tr = e.target.closest('tr')
            let td = tr.querySelector(".firstTd")
            let newInp = tr.querySelector(".newInp")
            td.innerHTML = newInp.value.trim()
            let secondTd = tr.querySelector(".secondTd")
            secondTd.innerHTML = `
            <button class='btn btn-warning edit'>Edit</button>
            `
        }  
    })
})