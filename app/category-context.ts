import type { SubjectId } from './atlas-data';
// Shared reference explanations are labeled as such, not presented as unique topic-specific chapters.
export const categoryContext: Record<SubjectId, Record<string,{title:string;paragraphs:string[]}>> = {
 cooking: {
  Basics:{title:'Make decisions from cues, not the clock alone',paragraphs:[
   'A recipe’s time assumes a particular ingredient size, starting temperature, pan, burner, and batch size. Those conditions rarely match perfectly. Use the time to decide when to check, then use the named endpoint to decide when to stop. Onion can be translucent, lightly golden, or deeply browned; each describes a different result, not a single universal state of cooked.',
   'Prepare fast-moving steps before turning on the heat. Set out a clean tasting spoon, somewhere safe for a hot lid, and the next ingredient. During a slow simmer, washing a board may fit naturally into the workflow. During spice blooming, leaving the pan to chop an onion may burn the spices. Organization should follow the pace of the method rather than requiring every task to be completed in advance.'
  ]},
  Techniques:{title:'Separate heat input, moisture, and the endpoint',paragraphs:[
   'The burner supplies energy, but it does not set the food’s temperature directly. A heavy pan stores more energy than a thin one; a large cold batch can cool either. When water collects around food, much of the incoming energy goes into evaporation. Browning may accelerate only after the surface becomes sufficiently dry. Increasing the burner cannot always compensate for a crowded pan.',
   'Name the endpoint before starting: a browned surface, a tender center, a reduced liquid, or a stable emulsion. These can require different adjustments. Dark outside and firm inside suggests a different problem from pale outside and tender inside. For animal foods, texture and color do not replace the applicable safe internal-temperature check. When testing a change, keep the ingredient cut and batch size consistent so the comparison teaches you something.'
  ]},
  Ingredients:{title:'Choose ingredients by the job they do',paragraphs:[
   'An ingredient can provide flavor, water, fat, acid, protein, starch, or physical structure—often several at once. Substitution succeeds when it preserves the necessary functions. Replacing cream with water removes both fat and body; replacing a firm lentil with a split red lentil changes the finished texture even if the cooking liquid is similar.',
   'Read the ingredient’s form as carefully as its name. Whole versus ground, fresh versus dried, drained versus undrained, and salted versus unsalted change how it behaves. Add an unfamiliar thickener or strong seasoning to a small sample before committing the entire dish. Keep notes on texture after cooling as well as when hot: starches, fats, and gels can change noticeably between the pan and the table.'
  ]},
  Cuisines:{title:'Learn a cuisine through specific dishes and cooks',paragraphs:[
   'Start with a named place, community, and preparation rather than a list of supposedly universal flavors. Regional food traditions are living practices with household variation. A useful first study identifies the staple, aromatic base, cooking fat, heat method, condiment, and serving context in one particular recipe. These choices explain more than a generic spice blend.',
   'Follow a knowledgeable cook’s version once before improvising. Record the original name and source, and note substitutions openly. Compare a second version only after you understand the first: differences may reflect region, available ingredients, religious practice, season, or personal preference. The goal is not to declare one version definitive, but to recognize what the method accomplishes and why the food is served as part of a particular meal.'
  ]},
  Recipes:{title:'Use a recipe as a controlled learning exercise',paragraphs:[
   'Read the ingredient list and method together. Mark divided ingredients, reserved cooking liquid, resting periods, and preparations hidden in phrases such as finely chopped or cooked and cooled. Check how many servings the formula assumes and whether your pan can hold the batch without changing the method.',
   'These practice formulas are editorial exercises, not kitchen-tested guarantees. Use the stated texture and safety checks, and record adjustments for your equipment. Doubling ingredient quantities does not double cooking time; changing pan depth can alter evaporation and heating. For a first attempt, preserve the scale and sequence where practical. Taste a complete bite before the final seasoning adjustment so sauce, starch, and vegetables are judged together.'
  ]},
  Troubleshooting:{title:'Diagnose before adding another ingredient',paragraphs:[
   'Describe the actual symptom precisely: too salty is different from too concentrated, and watery is different from a broken emulsion. Then ask when the change appeared. A sauce that thinned after vegetables entered suggests released water; one that separated after boiling suggests a different mechanism. The sequence of events is often more useful than the final appearance alone.',
   'Test the smallest reversible correction first. Take a spoonful into a separate bowl for a seasoning trial, or reduce only part of a sauce to compare. Do not add salt, acid, starch, and fat simultaneously if you want to know which one helped. Burned flavors and unsafe handling cannot always be rescued; avoid turning an unsuccessful test into a larger batch of the same problem.'
  ]},
  Reference:{title:'Turn reference information into a repeatable workflow',paragraphs:[
   'A reference table is a starting point, not a substitute for the conditions attached to it. A ratio may assume a particular grain, lid, pot, and heat level. A measurement may be by mass rather than volume. A safe temperature may require a rest period. Read the qualification before applying the number.',
   'Keep a brief record of the equipment, ingredient form, quantity, and endpoint that worked in your kitchen. When a result differs, compare those conditions before deciding that the whole method is wrong. Use authoritative, current guidance for food storage and preservation, and manufacturer instructions for unfamiliar equipment.'
  ]},
 },
 photography:{
  Camera:{title:'Separate viewpoint, capture, and file handling',paragraphs:[
   'Camera position determines perspective: moving closer exaggerates near-to-far size differences, while moving farther away reduces them. Focal length changes framing from that position. A lens change followed by walking backward changes both framing and perspective, which is why an uncontrolled comparison can teach the wrong lesson.',
   'Before a practice sequence, check file format, focus mode, stabilization, and whether ISO is automatic. Automatic settings can compensate for your manual change and hide its effect. Preserve original files and compare frames with their settings visible. On a phone, computational processing may alter tone, noise, and depth effects; distinguish those results from purely optical changes.'
  ]},
  Exposure:{title:'Brightness is not the same as captured light',paragraphs:[
   'Aperture and exposure duration influence how much light reaches the sensor. ISO affects the camera’s signal and output-brightness strategy; it does not create additional photons. Two files can look equally bright while containing different amounts of captured light and different noise or highlight limits. Compare the important detail, not only the preview brightness.',
   'Choose the constraint that matters first. For movement, select a duration that gives the intended blur. For a near-to-far subject, choose an aperture and focus distance that provide enough depth of field. Then adjust the remaining controls within the camera’s limits. A one-stop change doubles or halves light: halving duration from 1/125 to 1/250 second is one stop. Review important highlights and motion at useful magnification rather than trusting a tiny screen.'
  ]},
  Light:{title:'Read direction, size, contrast, and color separately',paragraphs:[
   'Direction describes where light comes from relative to the subject. Apparent source size influences shadow-edge softness. Contrast describes the relationship between bright and dark areas. Color describes the illumination’s spectral appearance. A large window can be soft yet highly directional; a small lamp can be hard yet produce low overall contrast if the room supplies substantial fill.',
   'Make a baseline, then move one thing. Rotate the subject to change modeling, move a reflector to change fill, or alter the background distance to change separation. Watch for catchlights, shadow direction, bright reflections, and spill. If the lighting is unpleasant, adding more sources before understanding the first often makes diagnosis harder.'
  ]},
  Composition:{title:'Control where attention goes',paragraphs:[
   'Viewers often notice bright contrast, faces, sharp detail, saturated color, and isolated shapes, but context changes their importance. Decide what should be noticed first and inspect anything that competes with it. A tiny bright patch at the edge can pull attention away from a carefully placed subject.',
   'Before changing camera settings, try changing position or the frame boundary. Check all four edges for accidental tangencies, clipped objects, and distractions. Make a second frame with one compositional change, then compare at thumbnail size. Guidelines such as thirds, symmetry, or leading lines are options for organizing attention—not tests a photograph must pass.'
  ]},
  Genres:{title:'Plan for the subject, then edit the evidence',paragraphs:[
   'A field workflow starts with purpose, access, light, and the moments you need. A landscape may depend on weather and a safe viewpoint; a portrait depends on communication and the participant’s comfort; a product photograph depends on surface and reflection control. The same exposure knowledge serves different priorities.',
   'Review a contact sheet rather than judging only the best isolated frame. Look for how position, timing, or direction changed the result. Obtain consent where appropriate, respect restrictions, and avoid creating a misleading impression in documentary work. Select a final image because it communicates the intended subject, not merely because it required the most effort to capture.'
  ]},
  Editing:{title:'Correct the foundation before local polish',paragraphs:[
   'Start with a neutral-enough baseline for evaluating the file: suitable profile, workable white balance, and global tonal placement. Then check crop and large distracting areas. Local dodging, burning, sharpening, and color changes should solve identifiable problems rather than accumulate because each adjustment looks temporarily more dramatic.',
   'Compare before and after at both fit-to-screen and detail views. Match brightness when comparing noise or sharpening, and inspect the intended output size. Preserve the original and an editable version. Export settings should fit the destination; a web JPEG and a print file can need different sizing, color handling, and sharpening. A pleasing screen preview is not proof of accurate print reproduction.'
  ]},
 },
 video:{
  Story:{title:'Give every shot an editorial job',paragraphs:[
   'A scene is easier to plan when you can say what the audience knows before it and what changes by the end. Translate that change into action, reaction, information, or a revealing absence. A wide shot can establish geography; an insert can explain an object; a close reaction can change the meaning of an action already shown.',
   'Separate essential coverage from optional embellishment. Rehearse the complete action so you can identify continuity and sound needs before moving into closer views. For nonfiction, preserve the speaker’s meaning and the context of events; narrative clarity is not permission to manufacture causality. Test a rough assembly early enough to discover missing material while a pickup is still possible.'
  ]},
  Camera:{title:'Choose recording settings as a pipeline',paragraphs:[
   'Delivery frame rate, capture frame rate, shutter duration, resolution, codec, and color profile interact. Recording more data is useful only if the camera, cards, storage, editor, and final destination support it. A log profile also needs a known monitoring and color-management path; a flat-looking image is not automatically a better starting point.',
   'Record a short end-to-end test before a consequential shoot. Check focus during movement, exposure under the actual lights, sound synchronization, file playback, and export. Use the camera’s own guidance for profile-specific exposure and monitoring. A general tutorial cannot supply universal waveform targets for every log implementation.'
  ]},
  Lighting:{title:'Solve the image with one source before adding another',paragraphs:[
   'Begin with the location’s existing light and the intended direction of attention. Identify the key source and decide what the background should contribute. A light is motivated when its direction and character make sense in the scene, even if an off-camera lamp strengthens that effect.',
   'Change placement, diffusion, reflected fill, or negative fill to solve a named problem. Flags block spill; diffusion changes the apparent emitting area when used appropriately; a reflector redirects available light. Keep electrical loads, hot fixtures, stands, and walking paths safe. Record a test and inspect skin, reflective objects, and the background together rather than evaluating the face alone.'
  ]},
  Audio:{title:'Capture a clean signal before planning repairs',paragraphs:[
   'The microphone records the room as well as the voice. Distance, direction, reflections, wind, clothing, and handling all affect intelligibility. Raising gain makes unwanted sound louder along with the intended sound; it does not improve the direct-to-room relationship. Place the microphone for the actual action, not merely where it is convenient.',
   'Monitor with headphones and listen to a recorded test. Leave appropriate headroom for louder delivery, following the recorder’s format and metering guidance. Capture room tone and keep microphone position consistent across takes when continuity matters. Noise removal and equalization can help, but neither reliably reconstructs clipped peaks or speech buried in heavy reverberation.'
  ]},
  Editing:{title:'Build meaning before transitions and effects',paragraphs:[
   'Organize source media and preserve verified backups before cutting. Assemble the essential action or argument with simple cuts first. A cut can preserve continuity, compress time, change emphasis, or introduce a new relationship. If you cannot explain its purpose, try removing it and watching again.',
   'Review picture and sound separately as well as together. A visual discontinuity can become less distracting when continuous sound supports it, but an audio bridge cannot fix a misleading story relationship. Watch the sequence at normal speed without stopping, then make targeted revisions. Repeatedly polishing one cut in isolation can hide a larger pacing problem.'
  ]},
  Delivery:{title:'Inspect the exported file, not just the timeline',paragraphs:[
   'The export is the deliverable. Confirm frame rate, dimensions, audio channels, captions, and color handling against the destination’s current requirements. Preserve a high-quality master and create smaller delivery copies from that source when appropriate, rather than repeatedly recompressing previous web exports.',
   'Watch and listen from beginning to end in a separate player. Check the first and last frames, transitions, titles, subtitle timing, missing media, silence, and unintended black frames. Test on a representative display and speaker or headphones. Keep project files, linked media, fonts or licenses where permitted, and a short delivery note so the work can be revised later.'
  ]},
 },
 drawing:{
  Fundamentals:{title:'Observe, place, compare, then refine',paragraphs:[
   'Begin with the drawing’s largest height, width, and direction. Those decisions constrain everything inside them. Use light construction so revision remains easy. A familiar object can trigger a symbol—an almond eye, a rectangular chair seat—before you have observed its actual angle. Comparing negative spaces and alignments interrupts that habit.',
   'Separate a mark-making drill from an observational drawing. In a line drill, smoothness or endpoint control may be the target. In a still life, the relationship between marks matters more than whether each stroke is beautiful. Check the biggest mismatch first; correcting a small contour while the overall proportion is wrong spends effort in the wrong order.'
  ]},
  Form:{title:'Describe volumes before decorating surfaces',paragraphs:[
   'A contour shows the visible boundary of a form, but it does not fully explain the volume. Centerlines, cross-contours, overlaps, and plane changes make orientation clearer. Draw through hidden portions lightly to test the structure, then choose which construction marks are useful in the finished image.',
   'When combining volumes, identify the connection plane and which surface is in front. When adding texture, make its direction and density follow the form. If a drawing becomes flat, remove detail and check the axes and overlaps. Rendering more carefully cannot make an impossible attachment structurally convincing.'
  ]},
  Perspective:{title:'Keep viewpoint and edge families consistent',paragraphs:[
   'The horizon represents eye level in the usual level-ground construction. Sets of parallel edges in the scene share vanishing behavior, but differently oriented objects can have different vanishing points. Do not send every line to whichever point is closest. Identify the edge family first.',
   'Use a small, simple box to test a construction before attempting a room or complex object. Extend selected edges lightly and compare their convergence. Vanishing points may fall outside the page; forcing them close together can create unwanted distortion. Construction is a checking tool, and a believable observational drawing need not display a visible grid.'
  ]},
  Light:{title:'Organize value groups before rendering transitions',paragraphs:[
   'Value describes lightness, not the name of a color. A dark object in light and a pale object in shadow can have similar observed values. Squinting or making a small monochrome study helps reveal the largest groups. Preserve those relationships before adding subtle gradients.',
   'Distinguish a form shadow from a cast shadow. The first occurs as a surface turns away from the light; the second occurs where another form blocks it. Edge softness depends on geometry and source size, not a rule that every shadow is equally blurry. Reflected light can describe a shadow-side plane, but exaggerating it may break the overall lighting pattern.'
  ]},
  Figure:{title:'Action and structure come before anatomy detail',paragraphs:[
   'First locate the action, support, and major mass tilts. The rib cage and pelvis may counter-rotate; limbs can compress in projection; the head can tilt independently. A proportion chart describes a convention, not every person or every perspective. Use the reference to check what is actually visible.',
   'Place a few landmarks and connect the masses with clear overlaps. Only then refine anatomy or clothing. A muscle should explain a structural relationship, not appear as a memorized shape pasted onto the pose. Compare the silhouette and negative spaces at each stage so detail does not gradually erase the original gesture.'
  ]},
  Practice:{title:'Use a feedback loop, not a page-count target',paragraphs:[
   'Choose a target you can observe: a consistent ellipse axis, a clearer value grouping, or a more accurate torso tilt. Make a baseline and label the largest mismatch. Repeat immediately with one correction. Ten pages without diagnosis may provide less useful feedback than two carefully compared attempts.',
   'Keep a small record of the reference, intended change, and outcome. Alternate a focused drill with an application drawing so the skill transfers. When receiving critique, ask which visible relationship causes the problem and what small test would help. Use the work’s intent to choose feedback rather than treating every preference as a requirement.'
  ]},
 },
};
