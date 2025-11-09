let matrix = [];

function matrix_grid () {
    const row_obj = document.querySelector('.js-matrix-input-rows');
    const row = Number(row_obj.value);
    const column_obj = document.querySelector('.js-matrix-input-columns');
    const column = Number(column_obj.value);
    let html_text = "<div>";
    let index = 0;
    for(let i = 0;i<row ; i++)
    {
        for(let j = 0;j<column;j++)
        {
            html_text = html_text + `<input class = "matrix-unit js-matrix-unit${index}">`
            index = index + 1; 
        }
        html_text = html_text + "<br>";
    }
    html_text = html_text + `</div><button class="fetch-values-button" onclick="fetch_func();
    operations();
    ">Fetch values</button>`
    const matrix_grid_obj = document.querySelector('.js-matrix-grid');
    matrix_grid_obj.innerHTML = html_text;
}
function fetch_func()
{
    
    
    const row_obj = document.querySelector('.js-matrix-input-rows');
    const row = Number(row_obj.value);
    const column_obj = document.querySelector('.js-matrix-input-columns');
    const column = Number(column_obj.value);
    for(let k = 0;k<row;k++)
    {
        matrix.push([]);
    }

    let index = 0;
    for(let i = 0;i<row;i++)
    {
        for(let j = 0;j<column;j++)
        {
            let num_obj = document.querySelector(`.js-matrix-unit${index}`);
            let num = Number(num_obj.value);
            matrix[i].push(num);
            index = index + 1;
        }
    }
    console.log(matrix);
    
}

function func(matrix_1)
{
    let j = 1;
    let k = 2;
    let ans = 0;
    for(let i = 0;i < matrix_1.length;i++)
    {
        if(i!=0)
        {
            j = 0;
        }
        if(i === 2)
        {
            k = 1
        }
        if(i%2 === 0)
        {
            ans = ans + matrix_1[0][i]*(matrix_1[1][j]*matrix_1[2][k] - matrix_1[2][j]*matrix_1[1][k]);
        }
        else if(i%2 === 1)
        {
            ans = ans - matrix_1[0][i]*(matrix_1[1][j]*matrix_1[2][k] - matrix_1[2][j]*matrix_1[1][k]);
        }
    }
    return ans;
}

function func2(det_list,list_1)
{
    let ans = 0;
    for(let i = 0; i < det_list.length; i++)
    {
        if(i%2 === 0){
            ans = ans + list_1[0][i]*det_list[i];
        }
        else if(i%2 === 1){
            ans = ans - list_1[0][i]*det_list[i];
        }
    }
    return ans;
}

function func1(list_1)
{
    if(list_1.length === 3){
        return func(list_1);

    }
    const det_list = [];
    for(let det = 0; det < list_1.length;det++)
    {
        let matrix_1 = [];
        let index = 0;
        for(let cre = 1; cre < list_1[0].length ; cre++)
        {
            matrix_1.push([]);
        }
        for(let i = 0; i < list_1.length;i++)
        {
            if(i === 0)
            {
                continue;
            }
            for(let j = 0;j < list_1[0].length;j++)
            {
                if(j==det)
                {
                    continue;
                }
                matrix_1[index].push(list_1[i][j]);
            }
            index = index + 1;
        }
        if(matrix_1.length === 3)
        {
            det_list.push(func(matrix_1));
        }
        else{
            det_list.push(func1(matrix_1));
        }
    }
    return func2(det_list,list_1);
}


function det_func()
{
    const row_obj = document.querySelector('.js-matrix-input-rows');
    const row = Number(row_obj.value);
    const column_obj = document.querySelector('.js-matrix-input-columns');
    const column = Number(column_obj.value);
    let ans = 0;
    if(row == 2 && column == 2)
    {
        ans = (matrix[0][0]*matrix[1][1] - matrix[0][1]*matrix[1][0]);
    }
    if(row == 3 && column == 3)
    {
        let i,j,k;
        for(i=0,j=1,k=2;i<row;i++)
        {
            if(i==2)
            {
                k = k -1;
            }
            if(i!=0)
            {
                j= 0;
            }
            if(i%2==0)
            {
                ans = ans + (matrix[0][i]*(matrix[1][j]*matrix[2][k] - matrix[2][j]*matrix[1][k]));
            }
            if(i%2!=0)
            {
                ans = ans - (matrix[0][i]*(matrix[1][j]*matrix[2][k] - matrix[2][j]*matrix[1][k]));
            }
        }
    }
    if((row >3 && row <=7) && (column >3 && column <=7))
    {
        
        ans = func1(matrix);
        
    }

    const result_obj = document.querySelector('.js-result');
    result_obj.classList.add('add-styles-result-div');
    result_obj.innerHTML = `Detreminent: ${ans}`;

}
function transpose(){
    const row_obj = document.querySelector('.js-matrix-input-rows');
    const row = Number(row_obj.value);
    const column_obj = document.querySelector('.js-matrix-input-columns');
    const column = Number(column_obj.value);
    let inner_html = `<p class="transpose-title">Transpose:</p><br><div class="transpose-div"><table class="transpose-table-styles">`;
    for(let i = 0;i<column;i++)
    {
        inner_html = inner_html + `<tr>`
        for(let j =0;j<row;j++)
        {
            inner_html = inner_html + `<td class="data-size">${matrix[j][i]}</td>`  
        }
        inner_html = inner_html + `</tr>`

    }
    inner_html = inner_html + `</table><p class="transpose-styles">T</p></div>`
    
    const result_obj = document.querySelector('.js-result');
    result_obj.classList.add('add-styles-result-div');
    result_obj.innerHTML = inner_html;
    

}
function square_root_func(ans){
    let squ_root = ans/2;
    for(let i = 1 ; i<= 15;i++)
    {
        squ_root = (((squ_root*squ_root) + ans )/ (2*squ_root));        

    }
    return squ_root;

}
function det_func_2(sub_matrix){
    return (sub_matrix[0][0]*sub_matrix[1][1] - sub_matrix[1][0]*sub_matrix[0][1]);
}
function det_func_3(row){
    let i,j,k;
    let ans = 0 ;
        for(i=0,j=1,k=2;i<row;i++)
        {
            if(i==2)
            {
                k = k -1;
            }
            if(i!=0)
            {
                j= 0;
            }
            if(i%2==0)
            {
                ans = ans + (matrix[0][i]*(matrix[1][j]*matrix[2][k] - matrix[2][j]*matrix[1][k]));
            }
            if(i%2!=0)
            {
                ans = ans - (matrix[0][i]*(matrix[1][j]*matrix[2][k] - matrix[2][j]*matrix[1][k]));
            }
        }
    return ans;
}
function inv_func_3(){
    const det_ans = det_func_3(matrix.length);
    //const det_ans_squ = square_root_func(det_ans);

    let det_list = [];
    for(let cre = 0 ; cre < matrix.length ; cre++){
        for(let div = 0 ; div < matrix.length ; div++){
            let sub_matrix = [];
            let index = 0;
            for(let i = 0 ; i < matrix.length ; i++){
                if(i === cre){
                    continue;
                }
                sub_matrix.push([]);
                for(let j = 0 ; j < matrix.length ; j++){
                    if(div === j){
                        continue;
                    }
                    sub_matrix[index].push(matrix[i][j]);
                    
                }
                index = index + 1;
            }
            det_list.push(det_func_2(sub_matrix));
        }
    }

    let adj_matrix = [];
    for(let i = 0 ; i < matrix.length ; i++){
        adj_matrix.push([]);
        let index = 0;
        for(let j = 0 ; j < matrix.length ; j++){
            adj_matrix[index].push(0);
        }
        index = index + 1;
    }

    let index = 0;
    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix.length; j++) {
            let val = det_list[index];
            if ((i + j) % 2 !== 0) {
                val = -val;
            }
            adj_matrix[i][j] = val;
            index++;
        }
    }

    console.table(adj_matrix)

    
    let inner_html = `<p class="transpose-title">Inverse Matrix:</p><br><div class="transpose-div"><table class="transpose-table-styles">`;
    for(let i = 0;i<matrix.length;i++)
    {
        inner_html = inner_html + `<tr>`
        for(let j =0;j<matrix.length;j++)
        {
            inner_html = inner_html + `<td class="data-size">${((adj_matrix[j][i]/det_ans).toFixed(3))}</td>`  
        }
        inner_html = inner_html + `</tr>`

    }
    inner_html = inner_html + `</table></div>`
    
    const result_obj = document.querySelector('.js-result');
    result_obj.classList.add('add-styles-result-div');
    result_obj.innerHTML = inner_html;


}

function inverse_matrix()
{
    if((matrix.length === 3) && (matrix[0].length === 3)){
        inv_func_3();
        return;
    }
    if((matrix.length === 2)&& (matrix[0].length === 2)){ 
        let adj_matrix = [[0 , 0] , [0 , 0]];
        adj_matrix[0][0] = matrix[1][1];
        adj_matrix[1][1] = matrix[0][0];
        adj_matrix[0][1] = -1*matrix[0][1];
        adj_matrix[1][0] = -1*matrix[1][0];
        
        const det_ans = det_func_2(matrix);

        let inner_html = `<p class="transpose-title">Inverse Matrix:</p><br><div class="transpose-div"><table class="transpose-table-styles">`;
        for(let i = 0;i<matrix.length;i++)
        {
            inner_html = inner_html + `<tr>`
            for(let j =0;j<matrix.length;j++)
            {
                inner_html = inner_html + `<td class="data-size">${((adj_matrix[i][j]/det_ans).toFixed(3))}</td>`  
            }
            inner_html = inner_html + `</tr>`

        }
        inner_html = inner_html + `</table></div>`
        
        const result_obj = document.querySelector('.js-result');
        result_obj.classList.add('add-styles-result-div');
        result_obj.innerHTML = inner_html;

        return;

    }
    const ans = func1(matrix);
    console.log(ans);
    //const det_squ = square_root_func(ans);
    //console.log(det_squ);
    let adj_det_list = []

    let adj_matrix = []
    for(let i = 0 ; i<matrix.length;i++)
    {
        adj_matrix.push([]);
    }
    console.log(adj_matrix)
    for(let adj = 0 ; adj < matrix.length;adj++)
    {
        for(let det = 0;det <matrix.length;det++)
        {
            let sub_matrix = [];
            for(let cre = 1;cre< matrix.length;cre++)
            {
                    sub_matrix.push([]);
            }
            let index = 0;
            for(let i = 0;i< matrix.length ;i++)
            {
                if(i===adj)
                {
                    continue;
                }
                for(let j = 0;j < matrix.length;j++)
                {
                    if(j===det){
                            continue;
                    }
                    sub_matrix[index].push(matrix[i][j])
                }
                index = index +1 ;
            }
            console.table(sub_matrix);
            adj_det_list.push(func1(sub_matrix));
        }
    }
    let index = 0;
    console.log(adj_det_list);

    for(let i = 0 ; i< adj_det_list.length;i++)
    {
        if((i % (matrix.length) == 0) && (i!=0)) 
        {
            index = index + 1 ;
        }
        let value = 0;
        if((i+index)%2 === 0)
        {
        value = adj_det_list[i]
        }
        else if((i + index)%2 === 1)
        {
        value = -1*adj_det_list[i]
        }
        adj_matrix[index].push(value);
    }

    const row_obj = document.querySelector('.js-matrix-input-rows');
    const row = Number(row_obj.value);
    const column_obj = document.querySelector('.js-matrix-input-columns');
    const column = Number(column_obj.value);
    let inner_html = `<p class="transpose-title">Inverse Matrix:</p><br><div class="transpose-div"><table class="transpose-table-styles">`;
    for(let i = 0;i<column;i++)
    {
        inner_html = inner_html + `<tr>`
        for(let j =0;j<row;j++)
        {
            inner_html = inner_html + `<td class="data-size">${((adj_matrix[j][i]/ans).toFixed(4))}</td>`  
        }
        inner_html = inner_html + `</tr>`

    }
    inner_html = inner_html + `</table></div>`
    
    const result_obj = document.querySelector('.js-result');
    result_obj.classList.add('add-styles-result-div');
    result_obj.innerHTML = inner_html;
    
    

}
function exp_func(squ_matrix,matrix,power){
    if(power === 1)
    {
        return squ_matrix;
    }
    let ans_matrix = [];
    for(let i = 0;i< matrix.length;i++)
    {
        ans_matrix.push([]);
    }
    for(let i = 0;i <matrix.length;i++)
    {
        for(let j = 0;j<matrix.length;j++)
        {
        ans_matrix[i].push(0);
        }
    }
    for(let i = 0;i< matrix.length;i++)
    {
        for(let j = 0;j<matrix.length;j++)
        {
        let prod = 0
        for(let k = 0;k<matrix.length;k++)
        {
            prod = prod + squ_matrix[i][k]*matrix[k][j];
            
        }
        ans_matrix[i][j] = prod;
        }
    }
    
    return exp_func(ans_matrix,matrix,power - 1)
    
}
function func_activate()
{
    const power = Number(document.querySelector('.js-exp-input').value);
    

    const exp_matrix = exp_func(matrix,matrix,power);
    let inner_html = `<p>Resultant matrix:</p><table class="exp-table">`;
    for(let i =0; i< matrix.length;i++)
    {
        inner_html = inner_html + `<tr>`
        for(let j =0;j<matrix.length;j++)
        {
            inner_html = inner_html + `<td class="exp-table-unit">${exp_matrix[i][j]}</td>`;
            
        }
        inner_html=inner_html + `</tr>`;
    }
    inner_html = inner_html + `</table>`;

    const result_obj = document.querySelector('.js-result');
    result_obj.classList.add('add-styles-result-div');
    result_obj.innerHTML = inner_html;

}
function mul_func(){
    const row_obj = document.querySelector('.js-matrix-input-rows');
    const column = Number(row_obj.value);
    const column_obj = document.querySelector('.js-matrix-input-columns');
    const row = Number(column_obj.value);
    let matrix_1 = [];
    let val = 0; 
    for(let i = 0 ; i < row ; i++)
    {
        matrix_1.push([]);
        for(let j = 0 ; j < column ; j++)
        {
            val = Number(document.querySelector(`.js-mul-matrix-unit-${i}${j}`).value);
            matrix_1[i].push(val);
        }
    }
    console.table(matrix_1);

    let inner_html = `<p>Resultant matrix:</p><div><table class="transpose-table-styles">`;
    let prod;
    for(let i = 0; i < matrix.length ;i++)
    {
        inner_html = inner_html + `<tr>`;
        for(let j = 0; j < matrix.length ;j++)
        {
        prod = 0;
        for(let k = 0; k < matrix[0].length ;k++)
        {
            prod = prod +  matrix[i][k]*matrix_1[k][j];
        } 
        inner_html = inner_html + `<td class="data-size">${prod}</td>`;
        }
        inner_html = inner_html + `</tr>`;
    }
    inner_html = inner_html + `</table></div>`;

    document.querySelector('.js-result').innerHTML = inner_html;
}

function multi_mat_func(){
    const row_obj = document.querySelector('.js-matrix-input-rows');
    const column = Number(row_obj.value);
    const column_obj = document.querySelector('.js-matrix-input-columns');
    const row = Number(column_obj.value);

    let inner_html = `<p>Enter the second matrix:</p><br><div>`;

    for(let i = 0 ; i < row ; i++){
        for(let j = 0 ; j < column ; j++){
            inner_html = inner_html + `<input class="matrix-unit js-mul-matrix-unit-${i}${j}">`;
        }
        inner_html = inner_html + `<br>`;
    }
    inner_html = inner_html + '</div><br><button class="result-button js-result-button" onclick = "mul_func();">Result</button>'

    const result_obj = document.querySelector('.js-result');
    result_obj.classList.add('add-styles-result-div');
    result_obj.innerHTML = inner_html;

}
function rank_func(){
    let rank = matrix.length;
    let t = 0;
    for(let i = 0 ; i < matrix.length - 1;i++)
    {
        for(let j = i+1;j < matrix.length ; j++)
        {
        if(!(matrix[i][i]))
        {
            if(matrix[i][0] != 0){
            t = matrix[j][0] / matrix[i][0];
            }
        }
        else{
            if(matrix[i][i] != 0){
            t = matrix[j][i] / matrix[i][i];
        }
        }
        for(let k = 0 ; k < matrix[0].length ; k++)
        {
        matrix[j][k] = matrix[j][k] - matrix[i][k]*t;
        }
    }
    }

    for(let i = matrix.length-1 ; i >=0 ; i--)
    {
        let sum = 0
        for(let j = 0 ;j < matrix[0].length ; j++)
        {
        sum = sum + matrix[i][j];
        }
        if(sum)
        {
        break;
        }
        else{
        rank = rank - 1;
        }
    }
    const result_obj = document.querySelector('.js-result');
    result_obj.classList.add('add-styles-result-div');
    result_obj.innerHTML = `Rank:${rank}`;

}
function add_func(){
    const row_obj = document.querySelector('.js-matrix-input-rows');
    const row = Number(row_obj.value);
    const column_obj = document.querySelector('.js-matrix-input-columns');
    const column = Number(column_obj.value);
    let matrix_1 = [];
    let val = 0; 
    for(let i = 0 ; i < row ; i++)
    {
        matrix_1.push([]);
        for(let j = 0 ; j < column ; j++)
        {
            val = Number(document.querySelector(`.js-add-matrix-unit-${i}${j}`).value);
            matrix_1[i].push(val);
        }
    }
    console.table(matrix_1);

    let inner_html = `<p>Resultant matrix:</p><div><table class="transpose-table-styles">`;
    let prod;
    for(let i = 0 ; i < matrix.length ; i++){
        inner_html = inner_html + `<tr>`;
        for(let j = 0 ; j < matrix[0].length ; j++){
            let sum = 0;
            sum = matrix[i][j] + matrix_1[i][j];
            inner_html = inner_html + `<td class="data-size">${sum}</td>`
        }
        inner_html = inner_html + `</tr>`;
    }
    inner_html = inner_html + `</table></div>`;

    const result_obj = document.querySelector('.js-result');
    result_obj.classList.add('add-styles-result-div');
    result_obj.innerHTML = inner_html;

}

function add_matrix_func(){
    const row_obj = document.querySelector('.js-matrix-input-rows');
    const row = Number(row_obj.value);
    const column_obj = document.querySelector('.js-matrix-input-columns');
    const column = Number(column_obj.value);

    let inner_html = `<p>Enter the second matrix:</p><br><div>`;

    for(let i = 0 ; i < row ; i++){
        for(let j = 0 ; j < column ; j++){
            inner_html = inner_html + `<input class="matrix-unit js-add-matrix-unit-${i}${j}">`;
        }
        inner_html = inner_html + `<br>`;
    }
    inner_html = inner_html + '</div><br><button class="result-button js-result-button" onclick = "add_func();">Result</button>'

    const result_obj = document.querySelector('.js-result');
    result_obj.classList.add('add-styles-result-div');
    result_obj.innerHTML = inner_html;

}

function sub_func(){
    const row_obj = document.querySelector('.js-matrix-input-rows');
    const row = Number(row_obj.value);
    const column_obj = document.querySelector('.js-matrix-input-columns');
    const column = Number(column_obj.value);
    let matrix_1 = [];
    let val = 0; 
    for(let i = 0 ; i < row ; i++)
    {
        matrix_1.push([]);
        for(let j = 0 ; j < column ; j++)
        {
            val = Number(document.querySelector(`.js-sub-matrix-unit-${i}${j}`).value);
            matrix_1[i].push(val);
        }
    }
    console.table(matrix_1);

    let inner_html = `<p>Resultant matrix:</p><div><table class="transpose-table-styles">`;
    let prod;
    for(let i = 0 ; i < matrix.length ; i++){
        inner_html = inner_html + `<tr>`;
        for(let j = 0 ; j < matrix[0].length ; j++){
            let sub = 0;
            sub = matrix[i][j] - matrix_1[i][j];
            inner_html = inner_html + `<td class="data-size">${sub}</td>`
        }
        inner_html = inner_html + `</tr>`;
    }
    inner_html = inner_html + `</table></div>`;

    const result_obj = document.querySelector('.js-result');
    result_obj.classList.add('add-styles-result-div');
    result_obj.innerHTML = inner_html;

}


function sub_matrix_func(){
    const row_obj = document.querySelector('.js-matrix-input-rows');
    const row = Number(row_obj.value);
    const column_obj = document.querySelector('.js-matrix-input-columns');
    const column = Number(column_obj.value);

    let inner_html = `<p>Enter the second matrix:</p><br><div>`;

    for(let i = 0 ; i < row ; i++){
        for(let j = 0 ; j < column ; j++){
            inner_html = inner_html + `<input class="matrix-unit js-sub-matrix-unit-${i}${j}">`;
        }
        inner_html = inner_html + `<br>`;
    }
    inner_html = inner_html + '</div><br><button class="result-button js-result-button" onclick = "sub_func();">Result</button>'

    const result_obj = document.querySelector('.js-result');
    result_obj.classList.add('add-styles-result-div');
    result_obj.innerHTML = inner_html;
}
function scalar_mul_func(){
    const scalar_val = Number(document.querySelector('.js-scalar-input').value);

    let inner_html = `<p>Resultant matrix:</p><div><table class="transpose-table-styles">`;
    
    for(let i = 0 ; i < matrix.length ; i++){
        inner_html = inner_html + `<tr>`;
        for(let j = 0 ; j < matrix[0].length ; j++){
            inner_html = inner_html + `<td class="data-size">${matrix[i][j]*scalar_val}</td>`
        }
        inner_html = inner_html + `</tr>`;
    }
    inner_html = inner_html + `</table></div>`;

    const result_obj = document.querySelector('.js-result');
    result_obj.classList.add('add-styles-result-div');
    result_obj.innerHTML = inner_html;

}

function operations(){
    const operations_obj = document.querySelector('.js-operations-grid');
    const operations = `<button class="operations-button" onclick="transpose();">Transpose</button><button class="operations-button" onclick="det_func();">Determinent</button><button class="operations-button" onclick ="inverse_matrix();">Inverse matrix</button><div class="tool-tip-div"><button class="exp-operations-button" onclick = "func_activate();">Exponential</button><input class="exp_input js-exp-input"><div class="power-value-div js-power-value-div">Power value</div></div><button class="operations-button" onclick = "multi_mat_func();">Multiplication</button><button class="operations-button" onclick="add_matrix_func();">Addition</button><button class="operations-button" onclick = "sub_matrix_func();">Subbraction</button><button class="operations-button" onclick = "rank_func();">Rank</button><div class="tool-tip-div"><button class="scalar-operations-button" onclick = "scalar_mul_func();">Scalar Multipliaction</button><input class="exp_input js-scalar-input"><div class="scalar-value-div">Scalar value</div></div>`;
    operations_obj.innerHTML = operations;

    document.querySelector('.js-exp-input').addEventListener('mouseover' , () => {
    const element = document.querySelector('.js-power-value-div');
    element.classList.add('tool-tip-div-of-exp');   

    });
    document.querySelector('.js-exp-input').addEventListener('mouseout' , () => {
    const element = document.querySelector('.js-power-value-div');
    element.classList.remove('tool-tip-div-of-exp');   

    });

    document.querySelector('.js-scalar-input').addEventListener('mouseover' , () => {
    const element = document.querySelector('.scalar-value-div');
    element.classList.add('tool-tip-div-of-exp');   

    });

    document.querySelector('.js-scalar-input').addEventListener('mouseout' , () => {
    const element = document.querySelector('.scalar-value-div');
    element.classList.remove('tool-tip-div-of-exp');   

    });

  

}

