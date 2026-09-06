import { topicVideos } from './guide-videos.generated';
import type { SubjectId } from './atlas-data';
import { videoAvailability } from './video-availability';

// Editorial exclusions after comparing the catalog goal with the returned video metadata.
// Availability checks are not an end-to-end review of spoken instruction.
export const videoExclusions: Record<string,string> = {
 'cooking:Lentils: types, ratios, and uses':'Health-oriented publisher; use a cooking-specific source for preparation.',
 'cooking:Weeknight tomato pasta':'One-pot method differs from this exercise’s separately cooked pasta.',
 'cooking:Cooking fats: flavor and heat':'Broad flavor overview does not specifically compare cooking fats.',
 'cooking:Chinese cooking: regional systems and wok logic':'A generic wok introduction cannot support the regional scope.',
 'cooking:Ethiopian and Eritrean cooking: injera and layered stews':'Quick injera shortcut does not teach the stew exercise or traditional fermented method.',
 'photography:Choose a lens by perspective':'Cinematography overview is not a controlled still-photography perspective demonstration.',
 'photography:Product photograph with one light':'Specialized commercial accessory demonstration does not match the simple one-light exercise.',
 'video:Sync sound and picture':'Timecode-generator setup is too equipment-specific for the foundational synchronization lesson.',
 'video:Turn an idea into a scene':'Whole-production overview does not closely teach scene construction.',
};
export function curatedVideo(id:SubjectId,title:string) {
 const key = `${id}:${title}`;
 const available=videoAvailability.results[key as keyof typeof videoAvailability.results];
 const video=topicVideos[key];
 return videoExclusions[key] || !video || !available?.available ? undefined : {...video,title:available.title,channel:available.channel};
}
export function videoScope(id:SubjectId,title:string) {
 const key=`${id}:${title}`;
 const scope:Record<string,string>={
 'photography:Focus modes and autofocus areas':'Sony a6000 demonstration. Focus-mode concepts transfer; button names and autofocus behavior vary by camera.',
 'photography:Metering modes explained':'Canon metering demonstration. Compare the metering concepts with your own camera manual.',
 'photography:Flash fundamentals off camera':'Godox V1 demonstration. Equipment and high-speed-sync setup are specific to that system.',
 'photography:Local adjustments with restraint':'ON1 software demonstration of dodging and burning. Apply the local-tone principle in your own editor.',
 'photography:Edit a consistent color palette':'Lightroom demonstration. Interface steps may differ in other versions and editors.',
 'cooking:Indian cooking: tempering, masala, and regional diversity':'Hindi-language demonstration of tempering. It supports that technique, not a survey of all Indian regional cuisines.',
 'cooking:Eggs: eight methods compared':'A longer survey of egg methods. Use the method relevant to your current exercise rather than treating it as a short single-topic lesson.',
 'cooking:Italian cooking: regions, restraint, and pasta':'Pasta-focused demonstration; it does not cover the full regional scope of Italian cooking.',
 'cooking:Thai cooking: aromatic pastes and dynamic balance':'Comparison of curry pastes; a supplement to the aromatic-paste portion of this guide.',
 'cooking:Grill with direct and indirect heat':'Charcoal demonstration focused on indirect heat. Consult your grill instructions before adapting the setup.',
 };
 return scope[key] || null;
}
