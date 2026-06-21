gdjs.LaboratorioCode = {};
gdjs.LaboratorioCode.localVariables = [];
gdjs.LaboratorioCode.idToCallbackMap = new Map();
gdjs.LaboratorioCode.GDFondoObjects1= [];
gdjs.LaboratorioCode.GDFondoObjects2= [];
gdjs.LaboratorioCode.GDDistractorObjects1= [];
gdjs.LaboratorioCode.GDDistractorObjects2= [];
gdjs.LaboratorioCode.GDEvidenciaObjects1= [];
gdjs.LaboratorioCode.GDEvidenciaObjects2= [];
gdjs.LaboratorioCode.GDComputadora_9595RetoObjects1= [];
gdjs.LaboratorioCode.GDComputadora_9595RetoObjects2= [];
gdjs.LaboratorioCode.GDDistractor2Objects1= [];
gdjs.LaboratorioCode.GDDistractor2Objects2= [];
gdjs.LaboratorioCode.GDJugadorObjects1= [];
gdjs.LaboratorioCode.GDJugadorObjects2= [];
gdjs.LaboratorioCode.GDTextoPuntosObjects1= [];
gdjs.LaboratorioCode.GDTextoPuntosObjects2= [];
gdjs.LaboratorioCode.GDTextoVidasObjects1= [];
gdjs.LaboratorioCode.GDTextoVidasObjects2= [];
gdjs.LaboratorioCode.GDTextoFeedbackObjects1= [];
gdjs.LaboratorioCode.GDTextoFeedbackObjects2= [];
gdjs.LaboratorioCode.GDPanelPreguntaObjects1= [];
gdjs.LaboratorioCode.GDPanelPreguntaObjects2= [];
gdjs.LaboratorioCode.GDTextoPreguntaObjects1= [];
gdjs.LaboratorioCode.GDTextoPreguntaObjects2= [];
gdjs.LaboratorioCode.GDOpcionAObjects1= [];
gdjs.LaboratorioCode.GDOpcionAObjects2= [];
gdjs.LaboratorioCode.GDOpcionBObjects1= [];
gdjs.LaboratorioCode.GDOpcionBObjects2= [];
gdjs.LaboratorioCode.GDOpcionCObjects1= [];
gdjs.LaboratorioCode.GDOpcionCObjects2= [];


gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDJugadorObjects1Objects = Hashtable.newFrom({"Jugador": gdjs.LaboratorioCode.GDJugadorObjects1});
gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDEvidenciaObjects1Objects = Hashtable.newFrom({"Evidencia": gdjs.LaboratorioCode.GDEvidenciaObjects1});
gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDJugadorObjects1Objects = Hashtable.newFrom({"Jugador": gdjs.LaboratorioCode.GDJugadorObjects1});
gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDDistractorObjects1Objects = Hashtable.newFrom({"Distractor": gdjs.LaboratorioCode.GDDistractorObjects1});
gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDJugadorObjects1Objects = Hashtable.newFrom({"Jugador": gdjs.LaboratorioCode.GDJugadorObjects1});
gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDComputadora_95959595RetoObjects1Objects = Hashtable.newFrom({"Computadora_Reto": gdjs.LaboratorioCode.GDComputadora_9595RetoObjects1});
gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDOpcionBObjects1Objects = Hashtable.newFrom({"OpcionB": gdjs.LaboratorioCode.GDOpcionBObjects1});
gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDOpcionAObjects1Objects = Hashtable.newFrom({"OpcionA": gdjs.LaboratorioCode.GDOpcionAObjects1});
gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDOpcionCObjects1Objects = Hashtable.newFrom({"OpcionC": gdjs.LaboratorioCode.GDOpcionCObjects1});
gdjs.LaboratorioCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("OpcionA"), gdjs.LaboratorioCode.GDOpcionAObjects1);
gdjs.copyArray(runtimeScene.getObjects("OpcionB"), gdjs.LaboratorioCode.GDOpcionBObjects1);
gdjs.copyArray(runtimeScene.getObjects("OpcionC"), gdjs.LaboratorioCode.GDOpcionCObjects1);
gdjs.copyArray(runtimeScene.getObjects("PanelPregunta"), gdjs.LaboratorioCode.GDPanelPreguntaObjects1);
gdjs.copyArray(runtimeScene.getObjects("TextoFeedback"), gdjs.LaboratorioCode.GDTextoFeedbackObjects1);
gdjs.copyArray(runtimeScene.getObjects("TextoPregunta"), gdjs.LaboratorioCode.GDTextoPreguntaObjects1);
gdjs.copyArray(runtimeScene.getObjects("TextoPuntos"), gdjs.LaboratorioCode.GDTextoPuntosObjects1);
gdjs.copyArray(runtimeScene.getObjects("TextoVidas"), gdjs.LaboratorioCode.GDTextoVidasObjects1);
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoPuntosObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoPuntosObjects1[i].getBehavior("Text").setText("Puntos: " + gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoVidasObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoVidasObjects1[i].getBehavior("Text").setText("Vidas: " + gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(1)));
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDPanelPreguntaObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDPanelPreguntaObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoPreguntaObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoPreguntaObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDOpcionAObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDOpcionAObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDOpcionBObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDOpcionBObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDOpcionCObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDOpcionCObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoFeedbackObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoFeedbackObjects1[i].getBehavior("Text").setText("Misión: recoge las evidencias y responde el reto.");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Evidencia"), gdjs.LaboratorioCode.GDEvidenciaObjects1);
gdjs.copyArray(runtimeScene.getObjects("Jugador"), gdjs.LaboratorioCode.GDJugadorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDJugadorObjects1Objects, gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDEvidenciaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.LaboratorioCode.GDEvidenciaObjects1 */
gdjs.copyArray(runtimeScene.getObjects("TextoFeedback"), gdjs.LaboratorioCode.GDTextoFeedbackObjects1);
gdjs.copyArray(runtimeScene.getObjects("TextoPuntos"), gdjs.LaboratorioCode.GDTextoPuntosObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).add(10);
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDEvidenciaObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDEvidenciaObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoPuntosObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoPuntosObjects1[i].getBehavior("Text").setText("Puntos: " + gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoFeedbackObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoFeedbackObjects1[i].getBehavior("Text").setText("Has recogido una evidencia. +10 puntos.");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Distractor"), gdjs.LaboratorioCode.GDDistractorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Jugador"), gdjs.LaboratorioCode.GDJugadorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDJugadorObjects1Objects, gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDDistractorObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.LaboratorioCode.GDJugadorObjects1 */
gdjs.copyArray(runtimeScene.getObjects("TextoFeedback"), gdjs.LaboratorioCode.GDTextoFeedbackObjects1);
gdjs.copyArray(runtimeScene.getObjects("TextoVidas"), gdjs.LaboratorioCode.GDTextoVidasObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(1).sub(1);
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoVidasObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoVidasObjects1[i].getBehavior("Text").setText("Vidas: " + gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(1)));
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoFeedbackObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoFeedbackObjects1[i].getBehavior("Text").setText("Cuidado: tocaste un distractor. Pierdes una vida.");
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDJugadorObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDJugadorObjects1[i].setPosition(100,100);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Computadora_Reto"), gdjs.LaboratorioCode.GDComputadora_9595RetoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Jugador"), gdjs.LaboratorioCode.GDJugadorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDJugadorObjects1Objects, gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDComputadora_95959595RetoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("OpcionA"), gdjs.LaboratorioCode.GDOpcionAObjects1);
gdjs.copyArray(runtimeScene.getObjects("OpcionB"), gdjs.LaboratorioCode.GDOpcionBObjects1);
gdjs.copyArray(runtimeScene.getObjects("OpcionC"), gdjs.LaboratorioCode.GDOpcionCObjects1);
gdjs.copyArray(runtimeScene.getObjects("PanelPregunta"), gdjs.LaboratorioCode.GDPanelPreguntaObjects1);
gdjs.copyArray(runtimeScene.getObjects("TextoPregunta"), gdjs.LaboratorioCode.GDTextoPreguntaObjects1);
{for(var i = 0, len = gdjs.LaboratorioCode.GDPanelPreguntaObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDPanelPreguntaObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoPreguntaObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoPreguntaObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDOpcionAObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDOpcionAObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDOpcionBObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDOpcionBObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.LaboratorioCode.GDOpcionCObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDOpcionCObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("OpcionB"), gdjs.LaboratorioCode.GDOpcionBObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDOpcionBObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).add(25);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("OpcionA"), gdjs.LaboratorioCode.GDOpcionAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDOpcionAObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoFeedback"), gdjs.LaboratorioCode.GDTextoFeedbackObjects1);
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoFeedbackObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoFeedbackObjects1[i].getBehavior("Text").setText("No es correcto. La evaluación solo al final no permite mejorar durante el aprendizaje.");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("OpcionC"), gdjs.LaboratorioCode.GDOpcionCObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LaboratorioCode.mapOfGDgdjs_9546LaboratorioCode_9546GDOpcionCObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoFeedback"), gdjs.LaboratorioCode.GDTextoFeedbackObjects1);
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoFeedbackObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoFeedbackObjects1[i].getBehavior("Text").setText("No es correcto. Castigar el error no ayuda al aprendizaje en la gamificación.");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoFeedback"), gdjs.LaboratorioCode.GDTextoFeedbackObjects1);
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoFeedbackObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoFeedbackObjects1[i].getBehavior("Text").setText("Juego terminado. Has perdido todas tus vidas. Reflexiona sobre tus decisiones.");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() >= 55);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TextoFeedback"), gdjs.LaboratorioCode.GDTextoFeedbackObjects1);
{for(var i = 0, len = gdjs.LaboratorioCode.GDTextoFeedbackObjects1.length ;i < len;++i) {
    gdjs.LaboratorioCode.GDTextoFeedbackObjects1[i].getBehavior("Text").setText("¡Misión cumplida! Has completado la experiencia gamificada correctamente.");
}
}
}

}


};

gdjs.LaboratorioCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LaboratorioCode.GDFondoObjects1.length = 0;
gdjs.LaboratorioCode.GDFondoObjects2.length = 0;
gdjs.LaboratorioCode.GDDistractorObjects1.length = 0;
gdjs.LaboratorioCode.GDDistractorObjects2.length = 0;
gdjs.LaboratorioCode.GDEvidenciaObjects1.length = 0;
gdjs.LaboratorioCode.GDEvidenciaObjects2.length = 0;
gdjs.LaboratorioCode.GDComputadora_9595RetoObjects1.length = 0;
gdjs.LaboratorioCode.GDComputadora_9595RetoObjects2.length = 0;
gdjs.LaboratorioCode.GDDistractor2Objects1.length = 0;
gdjs.LaboratorioCode.GDDistractor2Objects2.length = 0;
gdjs.LaboratorioCode.GDJugadorObjects1.length = 0;
gdjs.LaboratorioCode.GDJugadorObjects2.length = 0;
gdjs.LaboratorioCode.GDTextoPuntosObjects1.length = 0;
gdjs.LaboratorioCode.GDTextoPuntosObjects2.length = 0;
gdjs.LaboratorioCode.GDTextoVidasObjects1.length = 0;
gdjs.LaboratorioCode.GDTextoVidasObjects2.length = 0;
gdjs.LaboratorioCode.GDTextoFeedbackObjects1.length = 0;
gdjs.LaboratorioCode.GDTextoFeedbackObjects2.length = 0;
gdjs.LaboratorioCode.GDPanelPreguntaObjects1.length = 0;
gdjs.LaboratorioCode.GDPanelPreguntaObjects2.length = 0;
gdjs.LaboratorioCode.GDTextoPreguntaObjects1.length = 0;
gdjs.LaboratorioCode.GDTextoPreguntaObjects2.length = 0;
gdjs.LaboratorioCode.GDOpcionAObjects1.length = 0;
gdjs.LaboratorioCode.GDOpcionAObjects2.length = 0;
gdjs.LaboratorioCode.GDOpcionBObjects1.length = 0;
gdjs.LaboratorioCode.GDOpcionBObjects2.length = 0;
gdjs.LaboratorioCode.GDOpcionCObjects1.length = 0;
gdjs.LaboratorioCode.GDOpcionCObjects2.length = 0;

gdjs.LaboratorioCode.eventsList0(runtimeScene);
gdjs.LaboratorioCode.GDFondoObjects1.length = 0;
gdjs.LaboratorioCode.GDFondoObjects2.length = 0;
gdjs.LaboratorioCode.GDDistractorObjects1.length = 0;
gdjs.LaboratorioCode.GDDistractorObjects2.length = 0;
gdjs.LaboratorioCode.GDEvidenciaObjects1.length = 0;
gdjs.LaboratorioCode.GDEvidenciaObjects2.length = 0;
gdjs.LaboratorioCode.GDComputadora_9595RetoObjects1.length = 0;
gdjs.LaboratorioCode.GDComputadora_9595RetoObjects2.length = 0;
gdjs.LaboratorioCode.GDDistractor2Objects1.length = 0;
gdjs.LaboratorioCode.GDDistractor2Objects2.length = 0;
gdjs.LaboratorioCode.GDJugadorObjects1.length = 0;
gdjs.LaboratorioCode.GDJugadorObjects2.length = 0;
gdjs.LaboratorioCode.GDTextoPuntosObjects1.length = 0;
gdjs.LaboratorioCode.GDTextoPuntosObjects2.length = 0;
gdjs.LaboratorioCode.GDTextoVidasObjects1.length = 0;
gdjs.LaboratorioCode.GDTextoVidasObjects2.length = 0;
gdjs.LaboratorioCode.GDTextoFeedbackObjects1.length = 0;
gdjs.LaboratorioCode.GDTextoFeedbackObjects2.length = 0;
gdjs.LaboratorioCode.GDPanelPreguntaObjects1.length = 0;
gdjs.LaboratorioCode.GDPanelPreguntaObjects2.length = 0;
gdjs.LaboratorioCode.GDTextoPreguntaObjects1.length = 0;
gdjs.LaboratorioCode.GDTextoPreguntaObjects2.length = 0;
gdjs.LaboratorioCode.GDOpcionAObjects1.length = 0;
gdjs.LaboratorioCode.GDOpcionAObjects2.length = 0;
gdjs.LaboratorioCode.GDOpcionBObjects1.length = 0;
gdjs.LaboratorioCode.GDOpcionBObjects2.length = 0;
gdjs.LaboratorioCode.GDOpcionCObjects1.length = 0;
gdjs.LaboratorioCode.GDOpcionCObjects2.length = 0;


return;

}

gdjs['LaboratorioCode'] = gdjs.LaboratorioCode;
