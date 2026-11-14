// How a level is named in text where its name may be hidden (viewer.md "The spoiler model (viewer)")

/** What stands for a level whose name is hidden, inside a sentence. */
export const HIDDEN_LEVEL_TEXT = 'a level';

/** What stands for a voice log's name while it is hidden. */
export const HIDDEN_LOG_NAME = 'Voice log';

/** A voice log's name, or HIDDEN_LOG_NAME while spoilers are hidden and the log is not heard. */
export function voiceLogName(hide: boolean, heard: boolean, name: string): string {
    if (hide && !heard) return HIDDEN_LOG_NAME;
    return name;
}

/** A level's name, or HIDDEN_LEVEL_TEXT while its name is hidden. */
export function levelNameText(nameHidden: boolean[], levels: Array<{ n: string }>, levelIndex: number): string {
    if (nameHidden[levelIndex]) return HIDDEN_LEVEL_TEXT;
    return levels[levelIndex].n;
}
