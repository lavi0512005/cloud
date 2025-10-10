(function(){
  const g = id=>document.getElementById(id);
  const so1=g('so1'),so2=g('so2'),sel=g('pheptinh'),out=g('ketqua');
  g('btnTinh').onclick=()=>{
    const a=Number(so1.value), b=Number(so2.value);
    if(!Number.isFinite(a)||!Number.isFinite(b)){out.textContent='Vui lòng nhập đủ hai số hợp lệ.';return;}
    if(sel.value==='div'&&b===0){out.textContent='Không thể chia cho 0.';return;}
    if(sel.value==='mod'&&b===0){out.textContent='Không thể chia dư cho 0.';return;}
    const ops={add:(x,y)=>x+y,sub:(x,y)=>x-y,mul:(x,y)=>x*y,div:(x,y)=>x/y,mod:(x,y)=>x%y,pow:(x,y)=>Math.pow(x,y)};
    const res=ops[sel.value](a,b);
    out.textContent='Kết quả: '+(Number.isInteger(res)?res:String(res.toFixed(6)).replace(/0+$/,'').replace(/\.$/,''));
  };
  g('btnLamLai').onclick=()=>{so1.value='';so2.value='';sel.value='add';out.textContent='Kết quả sẽ hiển thị tại đây.';so1.focus();};
})();