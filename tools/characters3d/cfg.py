BASE={'walk':12,'turn':10,'spin':20,'look':24}
X={'cheer':24,'rest':22,'water':30,'bloom':26,'hop':30,'pop':28,'fizz':28,'open':28,'sip':24,'drum':24,'sizzle':26,'fix':24,'shine':24,'glow':26,'wave':24,'twinkle':26,'decorate':28,'gobble':24,'strut':24,'midnight':30}
PLANT_ACTS=['look','water','bloom','rest','water','bloom','spin']
CH={
 'turkey':(['gobble','strut'],['gobble','strut','gobble','look','spin']),
 'clock':(['midnight'],['midnight','midnight','look','spin']),
 'popper':(['pop'],['pop','pop','look']),
 'snowman':(['rest'],['look','spin','rest']),
 'heart':(['cheer'],['love','love','spin','look']),
 'letter':(['cheer'],['love','look','spin']),
 'shamrock':(['cheer','rest'],['spin','look','shine','rest']),
 'potgold':(['cheer'],['shine','shine','look']),
 'lephat':(['cheer'],['spin','look','shine']),
 'bunny':(['hop','rest'],['hop','hop','look','rest']),
 'basket':(['cheer'],['spin','look','shine']),
 'star':(['cheer'],['spin','shine','look','spin']),
 'firecracker':(['fizz'],['fizz','fizz','look']),
 'bouquet':(['cheer'],['love','spin','look']),
 'teacup':(['sip'],['sip','sip','look']),
 'gift':(['open'],['open','open','spin']),
 'drum':(['drum'],['drum','drum','look']),
 'tie':(['rest'],['spin','look','rest']),
 'mug':(['sip'],['sip','sip','look']),
 'grill':(['sizzle'],['sizzle','sizzle','look']),
 'toolbox':(['fix'],['fix','fix','look']),
 'hardhat':(['rest'],['look','spin','rest']),
 'lunchbox':(['rest'],['look','spin','rest']),
 'sun':(['shine'],['shine','spin','look']),
 'jack':(['glow'],['glow','glow','look','spin']),
 'pumpkin':(['rest'],['look','rest','spin','look']),
 'scarecrow':(['wave','rest'],['wave','wave','look','rest']),
 'tree':(['twinkle','decorate'],['twinkle','decorate','decorate','spin','look']),
 'plant_rose':(['water','bloom','cheer'],['water','bloom','love']),
 'plant_tulip':(['water','bloom','cheer'],['water','bloom','love']),
 'plant_poppy':(['water','bloom','rest'],['water','bloom','rest']),
}
for k in ['violet','orchid','spider','cactus']: CH['plant_'+k]=(['water','bloom','rest'],PLANT_ACTS)
def jobs(names=None):
  out=[]
  for n,(ex,_) in CH.items():
    if names and n not in names: continue
    for a,c in BASE.items(): out.append([n,a,c,a=='walk'])
    for a in ex: out.append([n,a,X[a],False])
  return out
