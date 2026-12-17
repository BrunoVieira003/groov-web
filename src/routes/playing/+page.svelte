<script lang="ts">
    import { songQueue } from "$lib/stores/queue";
    import ArtistsLabel from "$lib/components/artists-label.svelte";
    import Marquee from "$lib/components/marquee.svelte";
    import SongList from "$lib/components/song-list.svelte";
    import { currentSong } from "$lib/stores/player";
    import { fallbackImage } from "$lib/plugins/fallbackImage";
    import { targetedTrackIndex } from "$lib/stores/songAction";
    import toast from "svelte-hot-french-toast";
    import { API_URL } from "$lib";
    import removeFromQueueIcon from "$lib/assets/icons/remove-from-queue.svg?raw";

    let coverArtURL = $derived.by(() => {
        if (!$currentSong) {
            return "https://robohash.org/groov";
        }

        return `${API_URL}/songs/${$currentSong.id}/cover`;
    });

    let collectionLink = $derived.by(() => {
        switch ($songQueue.collection?.type) {
            case "artist":
                return `/artists/${$songQueue.collection.id}`;
            case "album":
                return `/albums/${$songQueue.collection.id}`;
            case "playlist":
                return `/playlists/${$songQueue.collection.id}`;
            default:
                return "";
        }
    });

    function removeFromQueue() {
        songQueue.removeFromQueue($targetedTrackIndex);
        toast.success("Song removed from queue");
    }
</script>

{#if $currentSong}
    <div class="flex not-md:flex-col gap-10 lg:gap-28">
        <div class="flex flex-col gap-4 w-10/12 mx-auto my-auto md:w-4/12">
            {#if $songQueue.collection?.name}
                <div class="-mb-2">
                    <p class="text-sm text-legend">
                        Playing from {$songQueue.collection.type}
                    </p>
                    <a href={collectionLink} class="text-lg text-heading hover:underline"
                        >{$songQueue.collection.name}</a
                    >
                </div>
            {/if}
            <img
                src={coverArtURL}
                alt="cover_art"
                class="cover sm:max-w-120 rounded-xl cover-glow"
                style:--glow={$currentSong.colors.vibrant ? `${$currentSong.colors.vibrant}4D` : undefined}
                {@attach fallbackImage}
            />
            <div
                class="flex items-center justify-between w-full sm:w-120 overflow-hidden"
            >
                <div
                    class="w-full data-hasYear:w-10/12"
                    data-hasYear={$currentSong.year}
                >
                    <Marquee>
                        <p class="text-(--colorful) text-xl font-bold">
                            {$currentSong?.title}
                        </p>
                    </Marquee>
                    <ArtistsLabel artists={$currentSong?.authors || []} />
                </div>
                <div class="w-fit">
                    <p class="text-legend">{$currentSong?.year}</p>
                </div>
            </div>
        </div>
        <div class="w-full md:flex-1 md:h-[78dvh] md:overflow-y-auto">
            <SongList
                collection={$songQueue.collection}
                tracks={$songQueue.tracks}
                extraActions={[{label: 'Remove from queue', icon: removeFromQueueIcon, cmd: removeFromQueue}]}
            />
        </div>
    </div>
{/if}
