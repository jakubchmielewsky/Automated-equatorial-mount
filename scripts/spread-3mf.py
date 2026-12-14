# Places 3MF parts side by side on a 180x180 bed: `solidcraft-cli` exports every part at the origin with no item transform.
import zipfile,re,sys,shutil,os
GAP=8
for f in sys.argv[1:]:
    z=zipfile.ZipFile(f); files={n:z.read(n) for n in z.namelist()}; z.close()
    s=files['3D/3dmodel.model'].decode()
    bb={}
    for m in re.finditer(r'<object id="(\d+)".*?</object>',s,re.S):
        v=re.findall(r'<vertex x="([-\d.e]+)" y="([-\d.e]+)" z="([-\d.e]+)"',m.group(0))
        c=[[float(p[i]) for p in v] for i in range(3)]
        bb[m.group(1)]=[(min(a),max(a)) for a in c]
    ids=re.findall(r'<item objectid="(\d+)"/>',s)
    total=sum(bb[i][0][1]-bb[i][0][0] for i in ids)+GAP*(len(ids)-1)
    x=90-total/2
    for i in ids:
        (x0,x1),(y0,y1),(z0,_)=bb[i]
        tx=x-x0; ty=90-(y0+y1)/2; tz=-z0
        s=s.replace(f'<item objectid="{i}"/>',f'<item objectid="{i}" transform="1 0 0 0 1 0 0 0 1 {tx:.4f} {ty:.4f} {tz:.4f}"/>')
        print(f,i,'x',round(x,1),round(x+x1-x0,1),'y',round(ty+y0,1),round(ty+y1,1),'zmin',round(z0,3))
        x+=x1-x0+GAP
    files['3D/3dmodel.model']=s.encode()
    with zipfile.ZipFile(f+'.tmp','w',zipfile.ZIP_DEFLATED) as o:
        for n,d in files.items(): o.writestr(n,d)
    os.replace(f+'.tmp',f)
