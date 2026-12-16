const verticalVent = [
    "m3_habitation_endless_shaft_start",
    "m3_delta_pier_intro_01",
    "m3_habitation_lab_ending",
    "hab_labs",
    "transition_habitation_to_silo",
    "transition_habitation_to_rottenduct_01",
    "transition_habitation_to_abyss_01"
]

const horizontalVent = [
    "transition_abyss_to_silo",
    "m4_abyss_endless_intro_01",
    //"m5_nest_endless_transition_intro"
]

const region = {
    "silos": {
        "tiles": [
            "m1_silos_air_01",
            "m1_silos_air_02",
            "m1_silos_air_03",
            "m1_silos_air_04",
            "m1_silos_air_05",
            "m1_silos_air_06",
            "m1_silos_air_07",
            "m1_silos_air_08",
            "m1_silos_air_09",
            "m1_silos_air_10",
            "m1_silos_air_11",
            "m1_silos_air_12",
            "m1_silos_air_15",
            "m1_silos_air_17",
            "m1_silos_broken_01",
            "m1_silos_broken_02",
            "m1_silos_broken_03",
            "m1_silos_broken_04",
            "m1_silos_broken_05",
            "m1_silos_broken_06",
            "m1_silos_broken_07",
            "m1_silos_broken_08",
            "m1_silos_broken_09",
            "m1_silos_broken_10",
            "m1_silos_broken_11",
            "m1_silos_broken_12",
            "m1_silos_broken_13",
            "m1_silos_broken_14",
            "m1_silos_broken_15",
            "m1_silos_construct_01",
            "m1_silos_construct_02",
            "m1_silos_construct_03",
            "m1_silos_safearea_01",
            "m1_silos_safearea_endless_01",
        ],
        "transitions": [
            "transition_silo_to_sink",
            "transition_silo_to_pipeworks_01",
            "campaign_interlude_silo_to_pipeworks_01",
        ]
    }, // COMPLETE
    "sink": {
        "tiles": [
            "s1_tangledsink_01",
            "s1_tangledsink_02",
            "s1_tangledsink_03",
            "s1_tangledsink_04",
            "s1_tangledsink_05",
            "s1_tangledsink_06",
        ],
        "transitions": [
            "transition_sink_to_silo",
            "campaign_interlude_sink_to_pipeworks_01",
            "transition_sink_to_chute",
        ]
    }, // COMPLETE
    "pipeworks": {
        "tiles": [
            "m2_pipeworks_drainage_01",
            "m2_pipeworks_drainage_02",
            "m2_pipeworks_drainage_03",
            "m2_pipeworks_drainage_04",
            "m2_pipeworks_drainage_05",
            "m2_pipeworks_drainage_06",
            "m2_pipeworks_drainage_07",
            "m2_pipeworks_drainage_08",
            "m2_pipeworks_drainage_09",
            "m2_pipeworks_drainage_10",
            "m2_pipeworks_drainage_11",
            "m2_pipeworks_drainage_12",
            "m2_pipeworks_drainage_13",
            "m2_pipeworks_drainage_14",
            "m2_pipeworks_organ_01",
            "m2_pipeworks_organ_02",
            "m2_pipeworks_organ_03",
            "m2_pipeworks_organ_04",
            "m2_pipeworks_organ_05",
            "m2_pipeworks_organ_06",
            "m2_pipeworks_organ_07",
            "m2_pipeworks_organ_08",
            "m2_pipeworks_organ_09",
            "m2_pipeworks_organ_10",
            "m2_pipeworks_organ_11",
            "m2_pipeworks_waste_01",
            "m2_pipeworks_waste_02",
            "m2_pipeworks_waste_03",
            "m2_pipeworks_waste_04",
            "m2_pipeworks_waste_05",
            "m2_pipeworks_waste_06",
            "m2_pipeworks_break_01",
        ],
        "transitions": [
            "m2_pipeworks_organism_entry_01",
            "transition_pipeworks_to_silo",
            "transition_pipeworks_to_habitation",
            "campaign_interlude_pipeworks_to_habitation_01",
            "campaign_interlude_pipeworks_to_habitation_02",
            "campaign_interlude_pipeworks_to_habitation_03",
            "transition_pipeworks_to_rottenduct_01",
        ]
    }, // COMPLETE
    "organism": {
        "tiles": [
            "m2_pipeworks_organism_01",
            "m2_pipeworks_organism_02",
            "m2_pipeworks_organism_03",
            "m2_pipeworks_organism_04",
            "m2_pipeworks_organism_05",
            "m2_pipeworks_organism_06",
        ],
        "transitions": [
            "m2_pipeworks_organism_exit_01"
        ]
    }, // COMPLETE
    "chute": {
        "tiles": [
            "s2_garbagechute_01",
            "s2_garbagechute_02",
            "s2_garbagechute_03",
            "s2_garbagechute_04",
            "s2_garbagechute_05",
            "s2_garbagechute_06",
        ],
        "transitions": [
            "s2_garbagechute_end_01",
        ]
    }, // COMPLETE
    "hab_shaft": {
        "tiles": [
            "m3_habitation_shaft_01",
            "m3_habitation_shaft_02",
            "m3_habitation_shaft_03",
            "m3_habitation_shaft_04",
            "m3_habitation_shaft_05",
            "m3_habitation_shaft_06",
            "m3_habitation_shaft_07",
        ],
        "transitions": [
            "m3_habitation_endless_shaft_end",
            "m3_habitation_shaft_to_pier"
        ]
    }, // COMPLETE
    "hab_pier": {
        "tiles": [
            "m3_habitation_pier_01",
            "m3_habitation_pier_02",
            "m3_habitation_pier_03",
            "m3_habitation_pier_04",
            "m3_habitation_pier_06"
        ],
        "transitions": [
            "m3_habitation_lab_lobby"
        ]
    }, // COMPLETE
    "lost_pier": {
        "tiles": [
            "m3_delta_pier_01",
            "m3_delta_pier_02",
            "m3_delta_pier_03",
            "m3_delta_pier_04",
            "m3_delta_pier_05",
            "m3_delta_pier_17",
        ],
        "transitions": [
            "m3_delta_pier_outro_01"
        ]
    }, // COMPLETE
    "hab_labs": {
        "tiles": [
            "m3_habitation_lab_01",
            "m3_habitation_lab_02",
            "m3_habitation_lab_03",
            "m3_habitation_lab_04",
            "m3_habitation_lab_05",
            "m3_habitation_lab_06",
            "m3_habitation_lab_07",
            "m3_habitation_lab_08",
            "m3_habitation_lab_09",
            "m3_habitation_lab_10",
            "m3_habitation_lab_11",
            "m3_habitation_lab_12",
            "m3_habitation_lab_haunted_01",
        ],
        "transitions": verticalVent
    }, // COMPLETE
    "ladder": {
        "tiles": [

        ],
        "transitions": [
            
        ]
    },
    "bodycavity": {
        "tiles": [
            "s3_bodycavity_01",
            "s3_bodycavity_02",
            "s3_bodycavity_chase_01",
            "s3_bodycavity_outro_01",
        ],
        "transitions": [
            "transition_bodycavity_to_rottenduct_01"
        ]
    }, // COMPLETE
    "rottenduct": {
        "tiles": [
            "s3_rottenduct_01",
            "s3_rottenduct_02",
            "s3_rottenduct_03",
            "s3_rottenduct_04",
            "s3_rottenduct_05",
            "s3_rottenduct_endless_break_01"
        ],
        "transitions": [
            "transition_rottenduct_to_bodycavity_01",
            "transition_rottenduct_to_habitation_01",
            "transition_rottenduct_to_pipeworks_01",
            "campaign_interlude_duct_to_abyss_01",
        ]
    }, // COMPLETE
    "abyss": {
        "tiles": [
            "m4_abyss_transit_01",
            "m4_abyss_transit_02",
            "m4_abyss_transit_03",
            "m4_abyss_transit_04",
            "m4_abyss_transit_05",
            "m4_abyss_transit_06",
            "m4_abyss_transit_07",
            "m4_abyss_handle_01",
            "m4_abyss_handle_02",
            "m4_abyss_handle_03",
            "m4_abyss_handle_hand_01",
            "m4_abyss_garden_01",
            "m4_abyss_garden_02",
            "m4_abyss_garden_03",
            "m4_abyss_garden_04",
            "m4_abyss_garden_05",
            "m4_abyss_garden_06",
        ],
        "transitions": [
            "m4_abyss_outro_01"
        ]
    }, // WIP
    "nest_infested": {
        "tiles": [

        ],
        "transitions": [
            
        ]
    },
    "nest_hotzone": {
        "tiles": [

        ],
        "transitions": [
            
        ]
    },
    "nest_trough": {
        "tiles": [

        ],
        "transitions": [
            
        ]
    },
    "nest_trough": {
        "tiles": [

        ],
        "transitions": [
            
        ]
    }
}

const connections = {
    // Silos
    "silos": "silos",
    "m1_intro_01": "silos",
    "transition_sink_to_silo": "silos",
    "transition_pipeworks_to_silo": "silos",
    "transition_habitation_to_silo": "silos",
    "transition_abyss_to_silo": "silos",

    // Sink
    "sink": "sink",
    "transition_silo_to_sink": "sink",

    // Pipeworks
    "pipeworks": "pipeworks",
    "transition_silo_to_pipeworks_01": "pipeworks",
    "campaign_interlude_silo_to_pipeworks_01": "pipeworks",
    "campaign_interlude_sink_to_pipeworks_01": "pipeworks",
    "m2_pipeworks_organism_exit_01": "pipeworks",
    "transition_rottenduct_to_pipeworks_01": "pipeworks",

    // Organism
    "organism": "organism",
    "m2_pipeworks_organism_entry_01": "organism",

    // Chute
    "chute": "chute",
    "transition_sink_to_chute": "chute",

    // Hab Transition
    "campaign_interlude_pipeworks_to_habitation_01": ["m3_habitation_entryway_01"],
    "campaign_interlude_pipeworks_to_habitation_02": ["m3_habitation_entryway_01"],
    "campaign_interlude_pipeworks_to_habitation_03": ["m3_habitation_entryway_01"],
    "m3_habitation_entryway_01": ["m3_habitation_shaft_intro"],
    "m3_habitation_endless_start": verticalVent,

    // Hab Shaft
    "hab_shaft": "hab_shaft",
    "s2_garbagechute_end_01": ["campaign_interlude_chute_to_habitation"],
    "campaign_interlude_chute_to_habitation": "hab_shaft",
    "m3_habitation_shaft_intro": "hab_shaft",
    "transition_pipeworks_to_habitation": verticalVent,
    "m3_habitation_endless_shaft_start": "hab_shaft",
    "m3_habitation_endless_shaft_end": verticalVent,

    // Hab Pier
    "hab_pier": "hab_pier",
    "m3_habitation_shaft_to_pier": ["m3_habitation_pier_entrance_01"],
    "m3_habitation_pier_entrance_01": [
        "m3_habitation_pier_01",
        "m3_habitation_pier_02",
        "m3_habitation_pier_03",
        "m3_habitation_pier_04",
        "m3_habitation_pier_06"
    ],

    // Hab Lost Pier
    "lost_pier": "lost_pier",
    "m3_delta_pier_intro_01": "lost_pier",
    "m3_delta_pier_outro_01": verticalVent,

    // Hab Labs
    "hab_labs": "hab_labs",
    "m3_habitation_lab_lobby": "hab_labs",

    // Rotten Duct
    "rottenduct": "rottenduct",
    "transition_pipeworks_to_rottenduct_01": "rottenduct",
    "transition_habitation_to_rottenduct_01": "rottenduct",
    "transition_bodycavity_to_rottenduct_01": "rottenduct",
    "transition_rottenduct_to_habitation_01": verticalVent,

    // Body Cavity
    "bodycavity": "bodycavity",
    "transition_rottenduct_to_bodycavity_01": "bodycavity",

    // Abyss
    "abyss": "abyss",
    "m3_habitation_lab_ending": ["campaign_interlude_habitation_to_abyss_01"],
    "campaign_interlude_habitation_to_abyss_01": "abyss",
    "m4_abyss_endless_start_01": "abyss",
    "transition_habitation_to_abyss_01": horizontalVent,
    "campaign_interlude_duct_to_abyss_01": horizontalVent,
    "m4_abyss_endless_intro_01": "abyss",
    "m4_abyss_outro_01": ["m4_abyss_endless_breakroom_01"],
    "m4_abyss_endless_breakroom_01": horizontalVent,
}

function mixedArea(levels=10, transChance=25, startingRoom="m1_intro_01", debug=false){
    let start = "loadlevels " + startingRoom
    let level = startingRoom

    transChance = (100-transChance)/100
    console.log(transChance)

    for (let x = 0; x < levels; x++){
        let regions = Object.keys(region)
        for (let y = 0; y < regions.length; y++){
            if (region[regions[y]].tiles.includes(level)){
                level = regions[y]
            }
        }

        if (connections[level] == undefined){
            console.log(level)
            continue
        }

        let newLevel = ""

        if (typeof connections[level] == "object"){
            newLevel = randomListItem(connections[level])
        } else if (Math.random() > transChance){
            newLevel = randomListItem(region[connections[level]].transitions)
        } else {
            newLevel = randomListItem(region[connections[level]].tiles)
        }

        while (regions.includes(newLevel)){
            if (Math.random() > transChance){
                newLevel = randomListItem(region[connections[newLevel]].transitions)
            } else {
                newLevel = randomListItem(region[connections[newLevel]].tiles)
            }
        }

        //newLevel = randomListItem(connections[level])

        if (newLevel)
        start += " " + newLevel
        level = newLevel
    }

    if (debug){start += "; noclip; godmode; fullbright"}

    return start
}