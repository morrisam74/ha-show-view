BASE={'walk':12,'turn':10,'spin':20,'look':24}
X={'walk_g':12,'turn_g':10,'cheer':24,'rest':22,'water':30,'bloom':26,'hop':30,'pop':28,'fizz':28,'open':28,'sip':24,'drum':24,'sizzle':26,'fix':24,'shine':24,'glow':26,'wave':24,'twinkle':26,'decorate':28,'gobble':24,'strut':24,'midnight':30}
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
for k in CH:
  if k.startswith('plant_') or k=='tree': CH[k][0].extend(['walk_g','turn_g'])
def jobs(names=None):
  out=[]
  for n,(ex,_) in CH.items():
    if names and n not in names: continue
    for a,c in BASE.items(): out.append([n,a,c,a=='walk'])
    for a in ex: out.append([n,a,X[a],a.startswith('walk')])
  return out

CR={}
for k in ['cardinal','bluebird','chickadee','goldfinch']: CR['bird_'+k]={'idle':12,'hop':10,'fly':8,'carry':8,'sing':16,'spin':20,'flip':8}
CR['bird_chick']={'idle':12,'hop':10,'spin':20,'flip':8}
CR['bird_eagle']={'soar':16}
CR['bat']={'fly':8}
CR['ghost']={'float':16,'wow':12,'happy':12,'spin':20}
CR['spider']={'dangle':12,'wow':10,'spin':20}
CR['hatch']={'idle':1,'wobble':12,'hatched':16,'emptied':1}
for pre,n in [('egg_',6),('candy_',6),('orn_',5),('beach_',4)]:
  for i in range(n): CR[pre+str(i)]={'boing':8,'happy':12,'spin':16}
CR['wreath']={'roll':12,'happy':12,'spin':20}
CR['nest']={'stage':5}
for i in range(5): CR['leaf_'+str(i)]={'tumble':24}
ONESHOT={'spin','stage','flip'}
def cjobs(names=None):
  return [[n,a,c,a not in ONESHOT] for n,an in CR.items() if not names or n in names for a,c in an.items()]

for col in ['ff5252','ffd740','40c4ff','69f0ae','ff4081','b388ff','e53935','1e88e5']: CR['rocket_'+col]={'fly':6,'spin':16}
CR['lights']={'twinkle':6}
CR['bunting']={'flutter':8}
CR['rainbow']={'grow':24,'happy':12}
ONESHOT.add('grow')
