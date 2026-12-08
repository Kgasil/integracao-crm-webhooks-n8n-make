const test=require('node:test');
const assert=require('node:assert/strict');
const workflow=require('./workflow_n8n_demo.json');
const nodes=workflow.nodes;
const fixture=new Function(nodes[1].parameters.jsCode)();
const output=new Function('$input',nodes[2].parameters.jsCode)({all:()=>fixture});
test('inactive, synthetic, priority routing and rejection',()=>{assert.equal(workflow.active,false);assert.deepEqual(output.map(o=>o.json.fila||o.json.status),["Prioritaria","Padrao","Rejeitado","Rejeitado","Rejeitado"]);assert.equal(output[0].json.descricao,'Atualizar cadastro');assert.equal(output[3].json.erro,'duplicado no lote');assert.equal(output[4].json.erro,'prioridade invalida');});
