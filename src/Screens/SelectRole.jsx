import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'

const SelectRole = () => {


    const navigation = useNavigation()

    const [selectedRoles, setSelectedRoles] = useState([])

    // roll list array

    const roleList = ['manager', 'developer', 'hr', 'tester', 'intern']

    const toggleRole = (role) => {
        if (selectedRoles.includes(role)) {
            setSelectedRoles(selectedRoles.filter(r => r !== role))
        } else {
            setSelectedRoles([...selectedRoles, role])
        }
    }


    // clear filter
    const onClear = () => {
        setSelectedRoles([])
    }

    return (
        <View style={styles.Container}>

            {roleList.map((role) => (
                <TouchableOpacity key={role} onPress={() => toggleRole(role)}>
                    <View style={styles.option}>

                        <Text style={{
                            marginLeft: 20,
                            fontSize: 16,
                            color: 'white',
                            textTransform: 'capitalize'
                        }}>
                            {role}
                        </Text>

                        <View style={{ position: 'absolute', right: 10 }}>
                            <Ionicons name="ellipse-outline" size={30} color='white' />

                            {selectedRoles.includes(role) && (
                                <Ionicons
                                    name="checkmark-outline"
                                    size={25}
                                    color="white"
                                    style={{ marginTop: -28, marginLeft: 4 }}
                                />
                            )}
                        </View>

                    </View>
                </TouchableOpacity>
            ))}

{/* confirm and clear Filter buttons */}    
       <View style={styles.Togglebtn}>
                <TouchableOpacity style={styles.clear} onPress={onClear}>
                    <Text style={{ textAlign: 'center', color: 'white' }}>
                        Clear Filter
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.confirm}
                    onPress={() =>
                        navigation.navigate('Filter', { roles: selectedRoles })
                    }
                >
                    <Text style={{ textAlign: 'center', color: 'white' }}>
                        Confirm
                    </Text>
                </TouchableOpacity>

            </View>

        </View>
    )
}

export default SelectRole

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        marginTop: 10
    },

    option: {
        height: 35,
        borderWidth: 2,
        borderColor: '#093a59',
        marginHorizontal: 20,
        borderRadius: 20,
        marginTop: 20,
        justifyContent: 'center',
        backgroundColor: '#2b9adf',
        elevation: 10
    },

    Togglebtn: {
        height: 120,
        width: '100%',
        borderWidth: 2,
        backgroundColor: '#2b9adf',
        bottom: 0,
        borderRadius: 20,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        elevation: 5,
        borderColor: '#093a59',
        position: 'absolute'
    },

    clear: {
        height: 40,
        width: '45%',
        borderWidth: 1,
        borderRadius: 30,
        justifyContent: 'center',
        borderColor: 'white',
    },

    confirm: {
        height: 40,
        width: '45%',
        borderWidth: 1,
        borderRadius: 30,
        justifyContent: 'center',
        borderColor: 'white',
    },
})