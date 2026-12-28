// O canhão de esquemas do Create põe blocos sem agir como jogador, e passaria por cima das travas. O Create deixa dizer o que cada
// bloco pede: aqui, o de era fechada responde "não dá", e o canhão o pula.
// O canhão não tem dono: vale a maior era que alguém já abriu neste mundo, como nas outras máquinas sem dono. Um jogador falso que
// nunca entrou responde exatamente isso. O Create guarda a resposta de cada bloco, então ela é refeita quando a era muda.
// Fica nos scripts de início porque os de servidor não podem guardar nada em "global".
let canhao = null
let eraDoMundo = 0

StartupEvents.postInit(event => {
  const requisitos = Java.loadClass('com.simibubi.create.api.schematic.requirement.SchematicRequirementRegistries').BLOCKS
  const requisitoDoBloco = Java.loadClass('com.simibubi.create.api.schematic.requirement.SchematicRequirementRegistries$BlockRequirement')
  const requisitoDeItem = Java.loadClass('com.simibubi.create.content.schematics.requirement.ItemRequirement')
  const perfil = Java.loadClass('com.mojang.authlib.GameProfile')
  const identidade = Java.loadClass('java.util.UUID')
  const travas = Java.loadClass('io.github.rakjsu.ninegates.Locks')
  const recusa = Java.cast(requisitoDoBloco, (estado, dados) => requisitoDeItem.INVALID)
  requisitos.registerProvider(bloco => canhao && travas.era(bloco.asItem().getDefaultInstance()) > Math.max(eraDoMundo, 1) ? recusa : null)
  canhao = {
    requisitos: requisitos,
    eras: Java.loadClass('io.github.rakjsu.ninegates.Eras'),
    falsos: Java.loadClass('net.neoforged.neoforge.common.util.FakePlayerFactory'),
    ninguem: new perfil(identidade.fromString('6e696e65-6761-3465-8000-63616e68616f'), '[canhao]')
  }
})

NativeEvents.onEvent('net.neoforged.neoforge.event.tick.ServerTickEvent$Post', event => {
  const servidor = event.getServer()
  if (!canhao || servidor.getTickCount() % 20 != 0) return
  const agora = canhao.eras.of(canhao.falsos.get(servidor.overworld(), canhao.ninguem))
  if (agora == eraDoMundo) return
  eraDoMundo = agora
  canhao.requisitos.invalidate()
})
