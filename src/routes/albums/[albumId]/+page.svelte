<script lang="ts">
    import type { PageProps } from "./$types";
    import type { Collection } from "$lib/state/queue.svelte";
    import PlayAll from "$lib/components/buttons/play-all.svelte";
    import SongList from "$lib/components/song-list.svelte";
    import { settings } from "$lib/state/settings.svelte";
    import Cassete from "$lib/components/cassete.svelte";
    import { songQueue } from "$lib/state/queue.svelte";
    import { player } from "$lib/state/player.svelte";
    import { formatAlbumDuration } from "$lib/formatters/songTime";
    import { formatCount } from "$lib/formatters/count";
    import AddToQueue from "$lib/components/buttons/add-to-queue.svelte";
    import { fallbackImage } from "$lib/plugins/fallbackImage";
    import { API_URL } from "$lib";

    let { data }: PageProps = $props();
    let albumDuration = $derived(
        data.album?.songs.reduce(
            (acc: number, song) => acc + (song.duration || 0),
            0,
        ) || 0,
    );

    let collection = $derived<Collection>({
        id: data.album?.id,
        type: "album",
        name: data.album?.title || "",
    });
</script>

<div
    class="w-full flex flex-col md:flex-row data-[layout=default]:flex-col gap-4 items-start"
    data-layout={settings.albumLayout}
>
    {#if settings.albumLayout === "default"}
        <div class="flex not-sm:flex-col gap-6 mb-6 w-full">
            <img
                src="{API_URL}/albums/{data.album?.id}/cover"
                alt="album_cover_art"
                class="cover self-center size-80 rounded-xl shadow-cover"
                {@attach fallbackImage}
            />
            <div class="flex flex-col justify-between gap-6 not-sm:text-center">
                <div>
                    <p class="mb-1 text-sm text-legend">Album</p>
                    <h1 class="text-5xl mb-2 text-heading">
                        {data.album?.title}
                    </h1>
                    <a
                        href="/artists/{data.album?.artist?.id}"
                        class="block mb-2 text-xl hover:underline text-subheading"
                        >{data.album?.artist?.name}</a
                    >
                    <p class="text-sm text-legend">
                        {formatCount(data.album?.songs.length, "song")} • {formatAlbumDuration(albumDuration)}
                    </p>
                </div>

                <div class="flex gap-2 items-center not-sm:justify-center">
                    <PlayAll tracks={data.album?.songs || []} {collection}/>
                    <AddToQueue tracks={data.album?.songs || []} />
                </div>
            </div>
        </div>
    {:else}
        <div
            class="flex flex-col w-10/12 md:w-1/3 mx-auto mt-2 sm:mt-4 gap-4 items-center sticky top-0"
        >
            <div class="shadow-cover w-full">
                <Cassete
                    title={data.album?.title || ""}
                    sidetitle={data.album?.artist?.name || ""}
                    subtitle={data.album?.artist?.name || ""}
                    tagText={data.album?.year || ""}
                    color={data.album?.colors.vibrant}
                    spinning={songQueue.collection?.id === data.album?.id &&
                        !player.paused}
                />
            </div>
            <div class="flex gap-2 items-center">
                <PlayAll tracks={data.album?.songs || []} {collection}/>
                <AddToQueue tracks={data.album?.songs || []} />
            </div>
        </div>
    {/if}

    <SongList tracks={data.album?.songs || []} {collection}/>
</div>
